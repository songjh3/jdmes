<template>
  <div class="mobile-page">
    <!-- 搜索区域 -->
    <div class="section-card">
      <div class="section-title">产品追溯</div>
      <a-input v-model:value="keyword" size="large" placeholder="输入条码/批号/工单号/物料号" @press-enter="onSearch" allow-clear>
        <template #prefix><search-outlined style="color:#1890ff" /></template>
      </a-input>
      <a-button type="primary" block size="large" :loading="loading" @click="onSearch" style="margin-top:12px;height:44px">
        <search-outlined /> 查询
      </a-button>
    </div>

    <!-- 追溯结果 -->
    <div v-if="traceData.length > 0">
      <!-- 统计摘要 -->
      <div class="section-card">
        <div class="stats-row">
          <div class="stat-item"><div class="stat-num" style="color:#1890ff">{{ traceData.length }}</div><div class="stat-label">追溯节点</div></div>
          <div class="stat-item"><div class="stat-num" style="color:#722ed1">{{ relatedOrders }}</div><div class="stat-label">涉及工单</div></div>
          <div class="stat-item"><div class="stat-num" style="color:#52c41a">{{ relatedQc }}</div><div class="stat-label">质检记录</div></div>
          <div class="stat-item"><div class="stat-num" style="color:#faad14">{{ relatedInventory }}</div><div class="stat-label">库存变动</div></div>
        </div>
      </div>

      <!-- 追溯时间线 -->
      <div class="section-card">
        <div class="section-title">追溯时间线</div>
        <div v-for="(item, idx) in traceData" :key="item.id" class="trace-item" :style="{ borderLeftColor: item.color }">
          <div class="trace-icon">{{ item.icon }}</div>
          <div class="trace-content">
            <div class="trace-header">
              <span class="trace-title">{{ item.title }}</span>
              <span class="trace-time">{{ item.time?.substring(5, 16) }}</span>
            </div>
            <div class="trace-desc">{{ item.desc }}</div>
            <div class="trace-tags">
              <a-tag v-for="tag in item.tags" :key="tag" size="small" color="blue">{{ tag }}</a-tag>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="searched && traceData.length === 0" class="section-card" style="text-align:center;padding:40px 16px">
      <div style="font-size:48px;opacity:0.3">🔍</div>
      <div style="color:#999;margin-top:8px">未找到相关追溯记录</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import { SearchOutlined } from '@ant-design/icons-vue'
import { getInventoryLogList } from '@/api/modules/basic-data'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList, getAssemblyRecordList, getAssemblyKeyPartList } from '@/api/modules/production'
import { getProcessInspectionList, getOqcInspectionList, getIncomingInspectionList } from '@/api/modules/quality'

const keyword = ref('')
const loading = ref(false)
const searched = ref(false)
const traceData = ref([])

const relatedOrders = computed(() => traceData.value.filter(t => t.type === 'workorder').length)
const relatedQc = computed(() => traceData.value.filter(t => t.type === 'inspect').length)
const relatedInventory = computed(() => traceData.value.filter(t => t.type === 'log').length)

async function onSearch() {
  if (!keyword.value) { message.warning('请输入追溯条件'); return }
  loading.value = true
  searched.value = true
  const kw = keyword.value
  const nodes = []

  // 库存日志
  const logRes = await getInventoryLogList({ page: 1, pageSize: 999 })
  ;(logRes.records || []).filter(r => r.materialNo?.includes(kw) || r.orderNo?.includes(kw) || r.batchNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'log' + r.id, type: 'log', color: r.qty > 0 ? '#52c41a' : '#faad14', icon: r.qty > 0 ? '📥' : '📤', time: r.createTime, title: r.bizType, desc: `${r.materialName} × ${Math.abs(r.qty)} ${r.qty > 0 ? '入库' : '出库'}`, tags: [r.docNo, r.operator] })
  })

  // 工单
  const [ppRes, asmRes] = await Promise.all([getPreProcessWorkOrderList({ page: 1, pageSize: 999 }), getAssemblyWorkOrderList({ page: 1, pageSize: 999 })])
  ;[...(ppRes.records || []), ...(asmRes.records || [])].filter(r => r.orderNo?.includes(kw) || r.materialNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'wo' + r.id, type: 'workorder', color: '#1890ff', icon: '📋', time: r.createTime, title: `工单 ${r.orderNo}`, desc: `${r.materialName} ${r.completedQty}/${r.qty} ${r.status}`, tags: [r.materialNo, r.status] })
  })

  // 过站记录
  const recRes = await getAssemblyRecordList({ page: 1, pageSize: 999 })
  ;(recRes.records || []).filter(r => r.barcode?.includes(kw) || r.workOrder?.includes(kw) || r.materialNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'rec' + r.id, type: 'record', color: '#722ed1', icon: '🔗', time: r.passTime, title: r.process, desc: `${r.materialName} by ${r.operator}`, tags: [r.barcode, r.workOrder] })
  })

  // 质检
  const [iqc, pqc, oqc] = await Promise.all([getIncomingInspectionList({ page: 1, pageSize: 999 }), getProcessInspectionList({ page: 1, pageSize: 999 }), getOqcInspectionList({ page: 1, pageSize: 999 })])
  ;[...(iqc.records || []), ...(pqc.records || []), ...(oqc.records || [])].filter(r => r.materialNo?.includes(kw) || r.workOrder?.includes(kw) || r.checkNo?.includes(kw)).forEach(r => {
    const result = r.checkResult || r.result || '待判定'
    const icon = result === '合格' ? '✅' : result === '不合格' ? '❌' : '⏳'
    const color = result === '合格' ? '#52c41a' : result === '不合格' ? '#ff4d4f' : '#faad14'
    nodes.push({ id: 'qc' + r.id, type: 'inspect', color, icon, time: r.checkTime || '', title: `质检 ${r.checkNo}`, desc: `${r.materialName || ''} ${result}`, tags: [r.checkNo, result] })
  })

  // 关键件
  const kpRes = await getAssemblyKeyPartList({ page: 1, pageSize: 999 })
  ;(kpRes.records || []).filter(r => r.workOrder?.includes(kw) || r.productNo?.includes(kw) || r.partNo?.includes(kw)).forEach(r => {
    nodes.push({ id: 'kp' + r.id, type: 'keypart', color: '#13c2c2', icon: '🔩', time: r.bindTime, title: `关键件 ${r.partName}`, desc: `绑定到 ${r.productName}`, tags: [r.workOrder, r.batchNo] })
  })

  nodes.sort((a, b) => (a.time || '').localeCompare(b.time || ''))
  traceData.value = nodes
  loading.value = false
}
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.stat-item { text-align: center; padding: 6px 0; }
.stat-num { font-size: 20px; font-weight: 700; }
.stat-label { font-size: 11px; color: #999; margin-top: 2px; }
.trace-item { display: flex; gap: 10px; padding: 10px 0 10px 12px; border-left: 3px solid #f0f0f0; margin-bottom: 4px; }
.trace-icon { font-size: 18px; flex-shrink: 0; margin-top: 2px; }
.trace-content { flex: 1; min-width: 0; }
.trace-header { display: flex; justify-content: space-between; align-items: center; }
.trace-title { font-size: 14px; font-weight: 600; color: #333; }
.trace-time { font-size: 11px; color: #999; }
.trace-desc { font-size: 12px; color: #666; margin: 2px 0; }
.trace-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
</style>
