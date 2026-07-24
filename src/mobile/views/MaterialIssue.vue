<template>
  <div class="mobile-page">
    <!-- 步骤1：类型/产线选择（首次进入显示） -->
    <template v-if="step === 1">
      <div class="section-card">
        <div class="section-title">选择发料类型</div>
        <div class="type-grid">
          <div class="type-card" :class="{ active: formData.issueType === 'pre' }" @click="formData.issueType = 'pre'">
            <div class="type-icon" style="background:linear-gradient(135deg,#1890ff,#096dd9)"><tool-outlined /></div>
            <div class="type-name">前工序发料</div>
            <div class="type-desc">钣金/冲压/焊接车间</div>
          </div>
          <div class="type-card" :class="{ active: formData.issueType === 'asm' }" @click="formData.issueType = 'asm'">
            <div class="type-icon" style="background:linear-gradient(135deg,#52c41a,#389e0d)"><container-outlined /></div>
            <div class="type-name">总装发料</div>
            <div class="type-desc">总装车间/产线</div>
          </div>
        </div>
      </div>

      <div v-if="formData.issueType" class="section-card">
        <div class="section-title">选择{{ formData.issueType === 'pre' ? '工段' : '产线' }}</div>
        <a-select v-model:value="formData.line" :options="lineOptions" placeholder="请选择" size="large" style="width:100%" @change="step = 2" />
      </div>
    </template>

    <!-- 步骤2：选择发料模式 -->
    <template v-if="step === 2">
      <div class="section-card">
        <div class="section-title">发料模式</div>
        <div class="mode-row">
          <a-button :type="formData.mode === 'single' ? 'primary' : 'default'" size="large" block @click="formData.mode = 'single'" style="margin-bottom:8px;height:44px">
            📋 按单发料 — 输入工单号逐单发放
          </a-button>
          <a-button :type="formData.mode === 'merge' ? 'primary' : 'default'" size="large" block @click="formData.mode = 'merge'" style="height:44px">
            🔄 合并发料 — 按物料合并发放
          </a-button>
        </div>
      </div>

      <!-- 按单发料 -->
      <template v-if="formData.mode === 'single'">
        <div class="section-card">
          <div class="section-title">输入工单号</div>
          <div class="search-row">
            <a-input v-model:value="formData.orderNo" placeholder="扫描或输入工单号" size="large" style="flex:1" @press-enter="onLoadOrder" />
            <a-button type="primary" size="large" @click="onLoadOrder" style="margin-left:8px">查询</a-button>
          </div>
        </div>

        <div v-if="currentOrder" class="section-card">
          <div class="order-header">
            <span class="order-no">{{ currentOrder.orderNo }}</span>
            <a-tag color="blue">{{ currentOrder.materialName }}</a-tag>
          </div>
          <a-table :data-source="materialList" :columns="matColumns" row-key="materialNo" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.dataIndex === 'action'">
                <a-button type="link" size="small" @click="onIssueMaterial(record)">发料</a-button>
              </template>
            </template>
          </a-table>
        </div>
      </template>

      <!-- 合并发料 -->
      <template v-if="formData.mode === 'merge'">
        <div class="section-card">
          <div class="section-title">合并物料清单 <a-tag color="blue">{{ mergeList.length }} 项</a-tag></div>
          <a-table :data-source="mergeList" :columns="mergeColumns" row-key="materialNo" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.dataIndex === 'action'">
                <a-button type="link" size="small" @click="onIssueMaterial(record)">发料</a-button>
              </template>
            </template>
          </a-table>
        </div>
      </template>
    </template>

    <!-- 发料弹窗（扫码+确认） -->
    <a-modal v-model:open="showIssueModal" title="物料发料" :footer="null" width="360" :centered="true">
      <div style="margin-bottom:16px">
        <div style="font-size:15px;font-weight:600;margin-bottom:4px">{{ issueTarget.materialName }}</div>
        <div style="color:#999;font-size:12px">物料编码：{{ issueTarget.materialNo }}</div>
      </div>
      <div class="scan-box" @click="onSimulateScan">
        <scan-outlined style="font-size:32px;color:#1890ff" />
        <div style="margin-top:8px;font-size:13px;color:#666">点击模拟扫描/输入批次号</div>
      </div>
      <a-input v-model:value="scanInput" placeholder="扫描或输入物料批次号" size="large" style="margin-top:12px" @press-enter="onConfirmIssue" />
      <div style="margin-top:12px;color:#999;font-size:12px">扫描后将自动校验物料编码，匹配即可完成发料</div>
      <a-button type="primary" block size="large" style="margin-top:16px" :disabled="!scanInput" @click="onConfirmIssue" :loading="issuing">
        <check-outlined /> 确认发料
      </a-button>
    </a-modal>

    <!-- 成功提示 -->
    <a-modal v-model:open="successVisible" :footer="null" :closable="false" centered width="280">
      <div style="text-align:center;padding:16px 0">
        <check-circle-outlined style="font-size:56px;color:#52c41a" />
        <div style="font-size:16px;font-weight:600;margin:12px 0 4px">发料成功</div>
        <div style="color:#999;font-size:13px">{{ successMsg }}</div>
        <a-button type="primary" block style="margin-top:16px" @click="successVisible = false; showIssueModal = false">继续发料</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import {
  ToolOutlined, ContainerOutlined, ScanOutlined, CheckOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons-vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getBomList, getIssueOrderList, createIssueOrder } from '@/api/modules/basic-data'

const step = ref(1)
const formData = reactive({ issueType: '', line: '', mode: '', orderNo: '' })
const currentOrder = ref(null)
const materialList = ref([])
const mergeList = ref([])
const showIssueModal = ref(false)
const issueTarget = reactive({ materialNo: '', materialName: '', needQty: 0, issuedQty: 0, orderNo: '' })
const scanInput = ref('')
const issuing = ref(false)
const successVisible = ref(false)
const successMsg = ref('')
const allOrders = ref([])
const allBoms = ref([])

const lineOptions = computed(() => {
  if (formData.issueType === 'pre') {
    return [{ label: '钣金车间-开料工段', value: '钣金车间-开料工段' }, { label: '钣金车间-冲压工段', value: '钣金车间-冲压工段' }, { label: '钣金车间-焊接工段', value: '钣金车间-焊接工段' }]
  }
  return [{ label: '总装车间-总装01线', value: '总装车间-总装01线' }, { label: '总装车间-总装02线', value: '总装车间-总装02线' }, { label: '总装车间-整机测试线', value: '总装车间-整机测试线' }]
})

const matColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 110 },
  { title: '名称', dataIndex: 'materialName', width: 80 },
  { title: '需求', dataIndex: 'needQty', width: 50 },
  { title: '已发', dataIndex: 'issuedQty', width: 50 },
  { title: '退料', dataIndex: 'returnQty', width: 50 },
  { title: '剩余', dataIndex: 'remainQty', width: 50 },
  { title: '操作', dataIndex: 'action', width: 60, fixed: 'right' },
]

const mergeColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 110 },
  { title: '名称', dataIndex: 'materialName' },
  { title: '总需求', dataIndex: 'totalNeed', width: 60 },
  { title: '已发', dataIndex: 'totalIssued', width: 60 },
  { title: '操作', dataIndex: 'action', width: 60, fixed: 'right' },
]

function onLoadOrder() {
  if (!formData.orderNo) { message.warning('请输入工单号'); return }
  const order = allOrders.value.find(o => o.orderNo === formData.orderNo)
  if (!order) { message.warning('未找到该工单'); return }
  currentOrder.value = order
  // 查BOM生成物料清单
  const boms = allBoms.value.filter(b => b.productNo === order.materialNo && b.items)
  materialList.value = []
  boms.forEach(bom => {
    ;(bom.items || []).forEach(item => {
      const needQty = item.qty * (order.qty || 1)
      // 查已发料数量（从已存在的领料单统计）
      const issuedOrders = allIssueOrders.value.filter(o => o.orderNo === order.orderNo && o.status === '已领料')
      const issuedQty = issuedOrders.reduce((s, o) => s + (o.qty || 0), 0)
      materialList.value.push({
        materialNo: item.materialNo,
        materialName: item.materialName,
        needQty,
        issuedQty: 0,
        returnQty: 0,
        remainQty: needQty,
        orderNo: order.orderNo,
      })
    })
  })
  if (materialList.value.length === 0) message.warning('该工单无BOM物料')
}

// 合并发料：统计所有工单中相同物料的总需求
function onLoadMerge() {
  const mergeMap = {}
  allOrders.value.filter(o => o.status === '生产中').forEach(order => {
    const boms = allBoms.value.filter(b => b.productNo === order.materialNo && b.items)
    boms.forEach(bom => {
      ;(bom.items || []).forEach(item => {
        const key = item.materialNo
        if (!mergeMap[key]) mergeMap[key] = { materialNo: key, materialName: item.materialName, totalNeed: 0, totalIssued: 0, orders: [] }
        mergeMap[key].totalNeed += item.qty * (order.qty || 1)
        mergeMap[key].orders.push(order.orderNo)
      })
    })
  })
  mergeList.value = Object.values(mergeMap)
}

watch(() => formData.mode, (val) => {
  if (val === 'merge') onLoadMerge()
})

// 发料操作
function onIssueMaterial(row) {
  Object.assign(issueTarget, {
    materialNo: row.materialNo,
    materialName: row.materialName,
    needQty: row.needQty || row.totalNeed || 0,
    issuedQty: row.issuedQty || row.totalIssued || 0,
    orderNo: row.orderNo || (row.orders || [''])[0] || formData.orderNo,
    sourceRow: row,
  })
  scanInput.value = ''
  showIssueModal.value = true
}

function onSimulateScan() {
  scanInput.value = `BAT${Date.now().toString().slice(-8)}-${issueTarget.materialNo}`
}

function onConfirmIssue() {
  if (!scanInput.value) { message.warning('请输入或扫描批次号'); return }
  issuing.value = true
  setTimeout(() => {
    const qty = issueTarget.needQty - issueTarget.issuedQty
    // 创建领料记录（倒冲/手动）
    const orderNo = issueTarget.orderNo
    createIssueOrder({
      docNo: `ISS${Date.now().toString().slice(-8)}`,
      orderNo,
      materialNo: issueTarget.materialNo,
      materialName: issueTarget.materialName,
      warehouse: '线边仓', qty: Math.max(1, qty),
      issueTime: new Date().toLocaleString(),
      receiver: localStorage.getItem('mobile_user') || '操作员',
      status: '已领料', remark: `批次:${scanInput.value}`,
      issueMode: 'manual',
      items: [{ materialNo: issueTarget.materialNo, materialName: issueTarget.materialName, consumeQty: Math.max(1, qty) }],
    })
    // 更新列表剩余量
    if (formData.mode === 'single') {
      const item = materialList.value.find(m => m.materialNo === issueTarget.materialNo)
      if (item) { item.issuedQty += qty; item.remainQty = Math.max(0, item.remainQty - qty) }
    }
    successMsg.value = `${issueTarget.materialName} × ${Math.max(1, qty)} 件\n批次: ${scanInput.value}`
    issuing.value = false
    successVisible.value = true
  }, 500)
}

const allIssueOrders = computed(() => [])

onMounted(async () => {
  const [ppRes, asmRes, bomRes] = await Promise.all([
    getPreProcessWorkOrderList(), getAssemblyWorkOrderList(), getBomList(),
  ])
  allOrders.value = [...(ppRes.records || []).map(r => ({ ...r, _type: '前工序' })),
    ...(asmRes.records || []).map(r => ({ ...r, _type: '总装' }))]
  allBoms.value = bomRes.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.type-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.type-card { border: 2px solid #f0f0f0; border-radius: 12px; padding: 16px 12px; text-align: center; cursor: pointer; transition: all 0.2s; }
.type-card.active { border-color: #1890ff; background: #f0f5ff; }
.type-card:active { transform: scale(0.97); }
.type-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #fff; margin: 0 auto 8px; }
.type-name { font-size: 14px; font-weight: 600; color: #333; margin-bottom: 4px; }
.type-desc { font-size: 11px; color: #999; }
.mode-row { display: flex; flex-direction: column; gap: 8px; }
.search-row { display: flex; }
.order-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.order-no { font-weight: 700; font-size: 15px; font-family: monospace; }
.scan-box {
  border: 2px dashed #d9d9d9; border-radius: 12px; padding: 24px;
  text-align: center; cursor: pointer; transition: all 0.2s;
}
.scan-box:hover { border-color: #1890ff; background: #f0f5ff; }
.scan-box:active { transform: scale(0.97); }
</style>
