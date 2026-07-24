<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="追溯条件"><a-input v-model:value="query.keyword" placeholder="输入条码/批号/工单号/物料号" style="width:280px" allow-clear /></a-form-item>
      <a-form-item label="方向"><a-select v-model:value="query.direction" placeholder="全部" style="width:120px" :options="[{label:'正向追溯',value:'forward'},{label:'反向追溯',value:'backward'}]" /></a-form-item>
      <template #actions><a-button type="primary" @click="onSearch">查询</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px" v-if="traceData.length > 0">
        <a-col :span="6"><a-statistic title="追溯节点" :value="traceData.length" /></a-col>
        <a-col :span="6"><a-statistic title="涉及工单" :value="relatedOrders.length" /></a-col>
        <a-col :span="6"><a-statistic title="涉及物料" :value="relatedMaterials.length" /></a-col>
        <a-col :span="6"><a-statistic title="质检记录" :value="relatedInspections.length" /></a-col>
      </a-row>
      <a-timeline v-if="traceData.length > 0">
        <a-timeline-item v-for="item in traceData" :key="item.id" :color="item.color">
          <template #dot><span :style="{fontSize:'16px'}">{{ item.icon }}</span></template>
          <div class="trace-item">
            <div class="trace-time">{{ item.time }}</div>
            <div class="trace-title">{{ item.title }}</div>
            <div class="trace-desc">{{ item.desc }}</div>
            <div class="trace-meta">
              <a-tag v-for="tag in item.tags" :key="tag" color="blue">{{ tag }}</a-tag>
            </div>
          </div>
        </a-timeline-item>
      </a-timeline>
      <a-empty v-if="traceData.length === 0" description="输入条码/批号/工单号/物料号进行追溯" />
    </a-card>
  </div>
</template>
<script setup>
import { ref, reactive, computed } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import { getInventoryLogList } from '@/api/modules/basic-data'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList, getAssemblyRecordList, getAssemblyKeyPartList } from '@/api/modules/production'
import { getProcessInspectionList, getOqcInspectionList, getIncomingInspectionList } from '@/api/modules/quality'

const query = reactive({ keyword: '', direction: 'forward' })
const traceData = ref([])

const relatedOrders = computed(() => traceData.value.filter(t => t.tags?.some(t => t.startsWith('工单:'))))
const relatedMaterials = computed(() => [...new Set(traceData.value.map(t => t.materialNo).filter(Boolean))])
const relatedInspections = computed(() => traceData.value.filter(t => t.type === 'inspect'))

async function onSearch() {
  if (!query.keyword) { traceData.value = []; return }
  const kw = query.keyword
  const nodes = []

  // 1. 库存日志
  const logRes = await getInventoryLogList({ page: 1, pageSize: 999 })
  ;(logRes.records || []).filter(r => r.materialNo?.includes(kw) || r.orderNo?.includes(kw) || r.batchNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'log' + r.id, type: 'log', color: r.qty > 0 ? 'green' : 'orange', icon: r.qty > 0 ? '📥' : '📤', time: r.createTime, title: r.bizType, desc: `${r.materialName} × ${Math.abs(r.qty)} ${r.qty > 0 ? '入库' : '出库'}到${r.warehouse}`, tags: [`单据:${r.docNo}`, `操作人:${r.operator}`, `物料:${r.materialNo}`], materialNo: r.materialNo })
  })

  // 2. 工单
  const ppRes = await getPreProcessWorkOrderList({ page: 1, pageSize: 999 })
  const asmRes = await getAssemblyWorkOrderList({ page: 1, pageSize: 999 })
  ;[...(ppRes.records || []), ...(asmRes.records || [])].filter(r => r.orderNo?.includes(kw) || r.materialNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'wo' + r.id, type: 'workorder', color: 'blue', icon: '📋', time: r.createTime, title: `工单 ${r.orderNo}`, desc: `${r.materialName} 计划${r.qty} 已完成${r.completedQty} ${r.status}`, tags: [`工单:${r.orderNo}`, `物料:${r.materialNo}`, `状态:${r.status}`], materialNo: r.materialNo })
  })

  // 3. 过站记录
  const recRes = await getAssemblyRecordList({ page: 1, pageSize: 999 })
  ;(recRes.records || []).filter(r => r.barcode?.includes(kw) || r.workOrder?.includes(kw) || r.materialNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'rec' + r.id, type: 'record', color: 'purple', icon: '🔗', time: r.passTime, title: `过站 ${r.process}`, desc: `${r.materialName} 在${r.workstation} ${r.process} by ${r.operator}`, tags: [`条码:${r.barcode}`, `工单:${r.workOrder}`], materialNo: r.materialNo })
  })

  // 4. 质检记录
  const [iqcRes, pqcRes, oqcRes] = await Promise.all([getIncomingInspectionList({ page: 1, pageSize: 999 }), getProcessInspectionList({ page: 1, pageSize: 999 }), getOqcInspectionList({ page: 1, pageSize: 999 })])
  ;[...(iqcRes.records || []), ...(pqcRes.records || []), ...(oqcRes.records || [])].filter(r => r.materialNo?.includes(kw) || r.workOrder?.includes(kw) || r.checkNo?.includes(kw)).forEach(r => {
    const result = r.checkResult || r.result || '待判定'
    nodes.push({ id: 'qc' + r.id, type: 'inspect', color: result === '合格' ? 'green' : result === '不合格' ? 'red' : 'orange', icon: result === '合格' ? '✅' : result === '不合格' ? '❌' : '⏳', time: r.checkTime || '', title: `质检 ${r.checkNo}`, desc: `${r.materialName || ''} ${result}`, tags: [`检验单:${r.checkNo}`, `结果:${result}`], materialNo: r.materialNo })
  })

  // 5. 关键件
  const kpRes = await getAssemblyKeyPartList({ page: 1, pageSize: 999 })
  ;(kpRes.records || []).filter(r => r.workOrder?.includes(kw) || r.productNo?.includes(kw) || r.partNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'kp' + r.id, type: 'keypart', color: 'cyan', icon: '🔩', time: r.bindTime, title: `关键件绑定 ${r.partName}`, desc: `绑定到 ${r.productName}`, tags: [`工单:${r.workOrder}`, `批号:${r.batchNo}`], materialNo: r.productNo })
  })

  // 按时间排序
  nodes.sort((a, b) => (a.time || '').localeCompare(b.time || ''))
  traceData.value = nodes
}

function onRefresh() { traceData.value = [] }
</script>
<style scoped>
.trace-item { margin-bottom: 8px; }
.trace-time { font-size: 12px; color: #999; }
.trace-title { font-size: 14px; font-weight: 600; color: #1a1a1a; }
.trace-desc { font-size: 13px; color: #666; margin: 2px 0; }
.trace-meta { margin-top: 4px; display: flex; flex-wrap: wrap; gap: 4px; }
</style>
