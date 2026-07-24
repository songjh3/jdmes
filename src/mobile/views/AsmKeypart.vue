<template>
  <div class="mobile-page">
    <!-- 列表视图：待换绑工单 -->
    <template v-if="!selectedOrder">
      <div class="section-card">
        <div class="section-title">待换绑工单 ({{ pendingOrders.length }})</div>
        <div v-if="pendingOrders.length === 0" style="text-align:center;padding:24px;color:#999">暂无待换绑工单</div>
        <div v-for="o in pendingOrders" :key="o.id" class="order-card" @click="onSelectOrder(o)">
          <div class="order-header">
            <span class="order-no">{{ o.orderNo }}</span>
            <a-tag :color="o.orderType === '返工生产' ? 'orange' : 'blue'" size="small">{{ o.orderType }}</a-tag>
          </div>
          <div class="order-material">{{ o.materialName }}</div>
          <div class="order-meta">{{ o.line }} · {{ o.completedQty }}/{{ o.qty }}</div>
          <right-outlined style="color:#ccc;font-size:10px" />
        </div>
      </div>
    </template>

    <!-- 换绑操作视图 -->
    <template v-else>
      <!-- 工单信息 -->
      <div class="section-card">
        <div class="back-header" @click="onBack"><left-outlined /> 返回列表</div>
        <div class="order-info">
          <div class="info-row"><span class="label">工单：</span><span>{{ currentOrder.orderNo }}</span></div>
          <div class="info-row"><span class="label">物料：</span><span>{{ currentOrder.materialName }}</span></div>
          <div class="info-row"><span class="label">产线：</span><span>{{ currentOrder.line }}</span></div>
        </div>
      </div>

      <!-- Step 1: 扫描整机SN -->
      <div class="section-card">
        <div class="step-header">
          <span class="step-badge" :class="{ active: mainSn, done: mainSn }">1</span>
          <span class="step-text">扫描整机SN</span>
        </div>
        <a-input v-model:value="scanInput" size="large" placeholder="扫描产品条码" @press-enter="onScanMainSn">
          <template #prefix><scan-outlined style="color:#1890ff" /></template>
        </a-input>
        <div v-if="mainSn" class="main-sn-bar">
          <a-tag color="blue" size="large">{{ mainSn }}</a-tag>
          <span style="font-size:12px;color:#52c41a">已锁定</span>
        </div>
      </div>

      <!-- Step 2: 当前绑定 + 换绑 -->
      <div class="section-card" v-if="mainSn">
        <div class="step-header">
          <span class="step-badge" :class="{ active: mainSn }">2</span>
          <span class="step-text">关键件换绑</span>
        </div>

        <!-- 需要绑定的关键件清单 -->
        <div v-if="requiredParts.length > 0" class="required-section">
          <div class="required-title">需要绑定的关键件：</div>
          <div v-for="(rp, idx) in requiredParts" :key="rp.keyPartNo" class="required-item">
            <div class="required-check">
              <check-circle-outlined v-if="isBound(rp.keyPartName)" style="color:#52c41a;font-size:18px" />
              <close-circle-outlined v-else style="color:#d9d9d9;font-size:18px" />
            </div>
            <div class="required-info">
              <div class="required-name">{{ rp.keyPartName }}</div>
              <div class="required-no">{{ rp.keyPartNo }}</div>
            </div>
            <div v-if="isBound(rp.keyPartName)" class="bound-actions">
              <a-button type="link" size="small" @click="onRemoveBound(rp.keyPartName)">换绑</a-button>
            </div>
          </div>
        </div>

        <!-- 扫码输入 -->
        <div class="scan-input">
          <a-input v-model:value="scanInput" size="large" placeholder="扫描新的关键件条码进行换绑" @press-enter="onScanKeyPart">
            <template #prefix><link-outlined style="color:#faad14" /></template>
          </a-input>
        </div>

        <!-- 已绑定列表 -->
        <div v-if="boundParts.length > 0" class="bound-list">
          <div class="bound-title">已绑定 ({{ boundParts.length }})</div>
          <div v-for="(p, idx) in boundParts" :key="idx" class="bound-item">
            <check-circle-outlined style="color:#52c41a;font-size:16px" />
            <div class="bound-info">
              <div class="bound-name">{{ p.partName }}</div>
              <div class="bound-sn">{{ p.sn }} · {{ p.time }}</div>
            </div>
            <a-button type="link" danger size="small" @click="boundParts.splice(idx, 1)">移除</a-button>
          </div>
        </div>
      </div>

      <!-- 提交 -->
      <div class="section-card" v-if="mainSn">
        <div class="check-summary">
          <span>已绑定: <b style="color:#52c41a">{{ boundParts.length }}</b></span>
          <span>需绑定: <b style="color:#1890ff">{{ requiredParts.length }}</b></span>
        </div>
        <a-button type="primary" block size="large" :loading="submitting" :disabled="boundParts.length === 0" @click="onSubmit" style="height:48px;font-size:16px">
          <link-outlined /> 确认换绑 ({{ boundParts.length }}件)
        </a-button>
      </div>
    </template>

    <!-- 成功弹窗 -->
    <div v-if="successPopup" class="scan-overlay" @click="successPopup = false">
      <div class="scan-result-card">
        <check-circle-outlined style="font-size:48px;color:#52c41a" />
        <div style="font-size:18px;font-weight:700;margin:12px 0 8px">换绑成功</div>
        <div style="color:#999;font-size:13px">整机 {{ lastMainSn }}</div>
        <div style="color:#999;font-size:13px">换绑 {{ lastCount }} 个关键件</div>
        <a-button type="primary" block style="margin-top:16px" @click="onContinue">继续换绑</a-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, CloseCircleOutlined, ScanOutlined, LinkOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons-vue'
import { getAssemblyWorkOrderList, getAssemblyKeyPartList } from '@/api/modules/production'
import { getProductKeyPartConfigList } from '@/api/modules/basic-data'

const orders = ref([])
const selectedOrder = ref(null)
const currentOrder = ref(null)
const mainSn = ref('')
const scanInput = ref('')
const boundParts = ref([])
const requiredParts = ref([])
const submitting = ref(false)
const successPopup = ref(false)
const lastMainSn = ref('')
const lastCount = ref(0)

const pendingOrders = computed(() => orders.value.filter(o => o.status === '生产中' || o.status === '已发布'))

const orderOptions = computed(() => orders.value
  .filter(r => r.status === '生产中' || r.status === '已发布')
  .map(r => ({ label: `${r.orderNo} - ${r.materialName} (${r.line})`, value: r.orderNo }))
)

function isBound(partName) {
  return boundParts.value.some(p => p.partName === partName)
}

function onSelectOrder(order) {
  currentOrder.value = order
  selectedOrder.value = order.orderNo
  mainSn.value = ''
  boundParts.value = []
  requiredParts.value = []
}

function onBack() {
  selectedOrder.value = null
  currentOrder.value = null
  mainSn.value = ''
  scanInput.value = ''
  boundParts.value = []
  requiredParts.value = []
}

async function onScanMainSn() {
  if (!scanInput.value) return
  mainSn.value = scanInput.value
  // 加载该产品需要绑定的关键件
  const order = orders.value.find(o => scanInput.value.includes(o.orderNo) || o.orderNo.includes(scanInput.value) || scanInput.value.includes(o.materialNo))
  if (order) {
    const configRes = await getProductKeyPartConfigList({ productNo: order.materialNo })
    requiredParts.value = configRes.records || []
  } else {
    const configRes = await getProductKeyPartConfigList()
    requiredParts.value = configRes.records || []
  }
  // 加载当前已绑定的关键件
  const kpRes = await getAssemblyKeyPartList({ workOrder: currentOrder.value?.orderNo || '' })
  boundParts.value = (kpRes.records || []).map(r => ({
    sn: r.batchNo || r.partNo,
    partName: r.partName,
    partNo: r.partNo,
    time: r.bindTime || '',
  }))
  scanInput.value = ''
  message.success(`已锁定整机SN: ${mainSn.value}`)
}

function onScanKeyPart() {
  if (!scanInput.value) return
  if (boundParts.value.some(p => p.sn === scanInput.value)) {
    message.warning('该关键件已绑定')
    scanInput.value = ''
    return
  }
  const matched = requiredParts.value.find(r => scanInput.value.toUpperCase().includes(r.keyPartNo.toUpperCase()))
  boundParts.value.push({
    sn: scanInput.value,
    partName: matched ? matched.keyPartName : '关键件',
    partNo: matched ? matched.keyPartNo : '',
    time: new Date().toLocaleString('zh-CN'),
  })
  message.success(`已绑定: ${matched ? matched.keyPartName : scanInput.value}`)
  scanInput.value = ''
}

function onRemoveBound(partName) {
  boundParts.value = boundParts.value.filter(p => p.partName !== partName)
  message.info(`已移除: ${partName}`)
}

async function onSubmit() {
  if (boundParts.value.length === 0) { message.warning('请至少绑定一个关键件'); return }
  submitting.value = true
  await new Promise(r => setTimeout(r, 500))
  lastMainSn.value = mainSn.value
  lastCount.value = boundParts.value.length
  successPopup.value = true
  submitting.value = false
}

function onContinue() {
  successPopup.value = false
  mainSn.value = ''
  scanInput.value = ''
  boundParts.value = []
  requiredParts.value = []
}

onMounted(async () => {
  const res = await getAssemblyWorkOrderList({ page: 1, pageSize: 999 })
  orders.value = res.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.back-header { font-size: 14px; color: #1890ff; cursor: pointer; margin-bottom: 12px; display: flex; align-items: center; gap: 4px; }
.step-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.step-badge { width: 24px; height: 24px; border-radius: 50%; background: #d9d9d9; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
.step-badge.active { background: #1890ff; }
.step-badge.done { background: #52c41a; }
.step-text { font-size: 15px; font-weight: 600; color: #333; flex: 1; }
.order-card { background: #fafafa; border-radius: 8px; padding: 12px; margin-bottom: 8px; cursor: pointer; border: 1px solid #f0f0f0; display: flex; align-items: center; gap: 8px; }
.order-card:active { border-color: #1890ff; background: #f0f5ff; }
.order-header { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
.order-no { font-weight: 600; font-size: 13px; font-family: monospace; }
.order-material { font-size: 13px; color: #333; }
.order-meta { font-size: 12px; color: #999; margin-top: 2px; }
.order-info { background: #f6f8fa; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
.info-row { font-size: 13px; line-height: 22px; }
.info-row .label { color: #999; }
.main-sn-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding: 10px; background: #f0f5ff; border-radius: 8px; }
.required-section { background: #f6f8fa; border-radius: 8px; padding: 12px; margin-bottom: 12px; }
.required-title { font-size: 13px; font-weight: 500; color: #333; margin-bottom: 8px; }
.required-item { display: flex; align-items: center; gap: 8px; padding: 6px 0; }
.required-check { flex-shrink: 0; }
.required-info { flex: 1; }
.required-name { font-size: 13px; font-weight: 500; color: #333; }
.required-no { font-size: 12px; color: #999; }
.bound-actions { flex-shrink: 0; }
.bound-list { margin-top: 12px; }
.bound-title { font-size: 13px; font-weight: 500; color: #52c41a; margin-bottom: 8px; }
.bound-item { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.bound-item:last-child { border-bottom: none; }
.bound-info { flex: 1; }
.bound-name { font-size: 13px; font-weight: 500; color: #333; }
.bound-sn { font-size: 12px; color: #999; font-family: monospace; }
.check-summary { display: flex; gap: 16px; margin-bottom: 12px; font-size: 13px; color: #666; }
.scan-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s; }
.scan-result-card { background: #fff; border-radius: 16px; padding: 24px 32px; text-align: center; width: 280px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); animation: scaleIn 0.3s ease-out; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
</style>
