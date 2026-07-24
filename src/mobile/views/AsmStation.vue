<template>
  <div class="mobile-page">
    <!-- Step 1: 选择产线 -->
    <div class="section-card">
      <div class="step-header">
        <span class="step-badge" :class="{ active: selectedLine, done: selectedLine }">1</span>
        <span class="step-text">选择产线</span>
        <a-tag v-if="selectedLine" color="green" size="small">{{ selectedLine }}</a-tag>
      </div>
      <a-select v-model:value="selectedLine" placeholder="请选择产线" size="large" style="width:100%" @change="onLineChange">
        <a-select-option v-for="l in lineOptions" :key="l.value" :value="l.value">{{ l.label }}</a-select-option>
      </a-select>
    </div>

    <!-- Step 2: 选择工位 -->
    <div class="section-card" :class="{ disabled: !selectedLine }">
      <div class="step-header">
        <span class="step-badge" :class="{ active: selectedLine && selectedWs, done: selectedWs }">2</span>
        <span class="step-text">选择工位</span>
        <a-tag v-if="selectedWs" color="green" size="small">{{ currentWs?.process }}</a-tag>
      </div>
      <a-select v-model:value="selectedWs" placeholder="请选择工位" size="large" style="width:100%" :options="wsOptions" :disabled="!selectedLine" @change="onWsChange" show-search />
      <div v-if="currentWs" class="ws-info">
        <div class="info-row"><span class="label">工位类型：</span><a-tag :color="wsTypeColor">{{ wsTypeName }}</a-tag></div>
        <div class="info-row"><span class="label">设备：</span><span>{{ currentWs.device }}</span></div>
        <div class="info-row" v-if="currentWs.needKeyPart"><span class="label">要求：</span><a-tag color="orange">需绑定关键件</a-tag></div>
      </div>
    </div>

    <!-- Step 3: 扫码操作 -->
    <div class="section-card" :class="{ disabled: !selectedWs }">
      <div class="step-header">
        <span class="step-badge" :class="{ active: selectedWs }">3</span>
        <span class="step-text">{{ wsActionTitle }}</span>
      </div>

      <!-- 关键件绑定 -->
      <template v-if="currentWs?.stationType === 'bind'">
        <div v-if="!mainSn" class="bind-section">
          <div class="bind-label">扫描整机SN</div>
          <a-input v-model:value="scanInput" size="large" placeholder="扫描整机条码" @press-enter="onBindMainSn">
            <template #prefix><scan-outlined style="color:#1890ff" /></template>
          </a-input>
        </div>
        <div v-else>
          <div class="main-sn-bar">
            <a-tag color="blue" size="large">{{ mainSn }}</a-tag>
            <span style="font-size:12px;color:#52c41a">已锁定</span>
          </div>
          <div class="bind-section">
            <div class="bind-label">扫描关键件SN <span style="color:#999;font-weight:400">（逐个扫描）</span></div>
            <a-input v-model:value="scanInput" size="large" placeholder="扫描关键件条码" @press-enter="onBindKeyPart">
              <template #prefix><link-outlined style="color:#faad14" /></template>
            </a-input>
          </div>
          <div v-if="boundParts.length > 0" class="bound-list">
            <div v-for="(p, idx) in boundParts" :key="idx" class="bound-item">
              <check-circle-outlined style="color:#52c41a;font-size:16px" />
              <div class="bound-info">
                <div class="bound-name">{{ p.partName }}</div>
                <div class="bound-sn">{{ p.sn }}</div>
              </div>
              <a-button type="link" danger size="small" @click="boundParts.splice(idx, 1)">移除</a-button>
            </div>
          </div>
          <a-button type="primary" block size="large" :loading="submitting" :disabled="boundParts.length === 0" @click="onBindSubmit" style="height:48px;font-size:16px;margin-top:12px">
            <link-outlined /> 确认绑定 ({{ boundParts.length }}件)
          </a-button>
        </div>
      </template>

      <!-- 上线/下线/普通过站 -->
      <template v-else>
        <a-form layout="vertical">
          <a-form-item label="整机条码">
            <a-input v-model:value="scanInput" size="large" :placeholder="currentWs?.stationType === 'online' ? '扫描产品条码上线' : currentWs?.stationType === 'offline' ? '扫描产品条码下线' : '扫描产品条码过站'" @press-enter="onQuickScan">
              <template #prefix><scan-outlined :style="{ color: currentWs?.stationType === 'offline' ? '#52c41a' : '#1890ff' }" /></template>
            </a-input>
          </a-form-item>
        </a-form>
        <a-button type="primary" block size="large" :loading="submitting" :disabled="!scanInput" @click="onQuickScan" :style="{ height: '48px', fontSize: '16px', background: currentWs?.stationType === 'offline' ? '#52c41a' : '', borderColor: currentWs?.stationType === 'offline' ? '#52c41a' : '' }">
          <check-circle-outlined /> {{ currentWs?.stationType === 'online' ? '确认上线' : currentWs?.stationType === 'offline' ? '确认下线' : '确认过站' }}
        </a-button>
      </template>
    </div>

    <!-- 过站记录 -->
    <div class="section-card" v-if="records.length > 0">
      <div class="section-title">过站记录 ({{ records.length }})</div>
      <div v-for="(r, idx) in records" :key="idx" class="record-item">
        <div class="record-icon" :style="{ color: r.type === '上线' ? '#1890ff' : r.type === '下线' ? '#52c41a' : r.type === '绑定' ? '#faad14' : '#722ed1' }">
          <check-circle-outlined />
        </div>
        <div class="record-info">
          <div class="record-title">{{ r.type }} - {{ r.sn }}</div>
          <div class="record-meta">{{ r.station }} · {{ r.time }}</div>
          <div v-if="r.parts" class="record-parts">
            <a-tag v-for="p in r.parts" :key="p" color="blue" size="small">{{ p }}</a-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 扫描中动画弹窗 -->
    <div v-if="scanAnimating" class="scan-overlay" @click.stop>
      <div class="scan-card">
        <div class="scan-radar">
          <div class="radar-ring ring1"></div>
          <div class="radar-ring ring2"></div>
          <div class="radar-ring ring3"></div>
          <scan-outlined class="radar-icon" />
        </div>
        <div class="scan-text">扫描中...</div>
        <div class="scan-sub">{{ scanAnimText }}</div>
      </div>
    </div>

    <!-- 扫描结果弹窗 -->
    <div v-if="scanResult" class="scan-overlay" @click="scanResult = null">
      <div class="scan-result-card" :class="scanResult.type">
        <div class="result-icon">
          <check-circle-outlined v-if="scanResult.type === 'success'" />
          <link-outlined v-else-if="scanResult.type === 'bind'" />
        </div>
        <div class="result-title">{{ scanResult.title }}</div>
        <div class="result-order">{{ scanResult.orderNo }}</div>
        <div class="result-sn">{{ scanResult.sn }}</div>
        <div class="result-count">
          已扫码 <span class="count-num">{{ scanResult.scanned }}</span> / {{ scanResult.total }}
        </div>
        <a-progress :percent="scanResult.total ? Math.round(scanResult.scanned / scanResult.total * 100) : 0" :stroke-color="scanResult.type === 'success' ? '#52c41a' : '#faad14'" style="margin-top:12px" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, ScanOutlined, LinkOutlined } from '@ant-design/icons-vue'
import { getAssemblyLineList, getAssemblyWorkstationList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getProductKeyPartConfigList } from '@/api/modules/basic-data'

const lines = ref([])
const workstations = ref([])
const orders = ref([])
const selectedLine = ref(null)
const selectedWs = ref(null)
const currentWs = ref(null)
const scanInput = ref('')
const submitting = ref(false)
const records = ref([])

// 关键件绑定
const mainSn = ref('')
const boundParts = ref([])
const requiredParts = ref([])

// 扫描动画
const scanAnimating = ref(false)
const scanAnimText = ref('')
let scanTimer = null

// 扫描结果弹窗
const scanResult = ref(null)
let resultTimer = null

const lineOptions = computed(() => lines.value.map(l => ({ label: l.name, value: l.name })))
const wsOptions = computed(() => {
  if (!selectedLine.value) return []
  return workstations.value.filter(w => w.line === selectedLine.value).map(w => ({ label: `${w.name} (${w.process})`, value: w.code }))
})

const wsTypeMap = { online: '上线', offline: '下线', process: '过站', bind: '关键件绑定' }
const wsTypeColorMap = { online: 'blue', offline: 'green', process: 'purple', bind: 'orange' }
const wsTypeName = computed(() => wsTypeMap[currentWs.value?.stationType] || '过站')
const wsTypeColor = computed(() => wsTypeColorMap[currentWs.value?.stationType] || 'default')

const wsActionTitle = computed(() => {
  const t = currentWs.value?.stationType
  if (t === 'online') return '扫码上线'
  if (t === 'offline') return '扫码下线'
  if (t === 'bind') return '关键件绑定'
  return '扫码过站'
})

function onLineChange() {
  selectedWs.value = null
  currentWs.value = null
  resetForm()
}

function onWsChange(code) {
  currentWs.value = workstations.value.find(w => w.code === code) || null
  resetForm()
}

function resetForm() {
  scanInput.value = ''
  mainSn.value = ''
  boundParts.value = []
  requiredParts.value = []
}

// 显示扫描动画
function showScanAnimation(text, duration = 1200) {
  return new Promise(resolve => {
    scanAnimText.value = text
    scanAnimating.value = true
    if (scanTimer) clearTimeout(scanTimer)
    scanTimer = setTimeout(() => {
      scanAnimating.value = false
      resolve()
    }, duration)
  })
}

// 显示扫描结果弹窗
function showScanResult(type, title, orderNo, sn, scanned, total, autoCloseMs = 1500) {
  scanResult.value = { type, title, orderNo, sn, scanned, total }
  if (resultTimer) clearTimeout(resultTimer)
  resultTimer = setTimeout(() => { scanResult.value = null }, autoCloseMs)
}

// 快速扫码（上线/下线/普通过站）
async function onQuickScan() {
  if (!scanInput.value) { message.warning('请扫描条码'); return }
  const barcode = scanInput.value
  const ws = currentWs.value
  const order = orders.value.find(o => barcode.includes(o.orderNo) || o.orderNo.includes(barcode))

  // 显示扫描动画
  const actionText = ws.stationType === 'online' ? '正在识别条码并上线...' : ws.stationType === 'offline' ? '正在识别条码并下线...' : '正在识别条码并过站...'
  await showScanAnimation(actionText)

  // 记录
  const type = ws.stationType === 'online' ? '上线' : ws.stationType === 'offline' ? '下线' : '过站'
  records.value.unshift({ type, sn: barcode, station: ws.name, time: new Date().toLocaleString('zh-CN') })

  // 显示结果弹窗（1.5秒自动关闭）
  const scannedCount = records.value.filter(r => r.sn === barcode).length
  showScanResult('success', `${type}成功`, order?.orderNo || '', barcode, scannedCount, order?.qty || scannedCount, 1500)

  scanInput.value = ''
}

// 关键件绑定 - 扫描整机SN
async function onBindMainSn() {
  if (!scanInput.value) return
  const barcode = scanInput.value

  // 显示扫描动画
  await showScanAnimation('正在识别整机SN...')

  mainSn.value = barcode
  // 加载该产品需要绑定的关键件
  const order = orders.value.find(o => barcode.includes(o.orderNo) || o.orderNo.includes(barcode) || barcode.includes(o.materialNo))
  if (order) {
    const configRes = await getProductKeyPartConfigList({ productNo: order.materialNo })
    requiredParts.value = configRes.records || []
  } else {
    const configRes = await getProductKeyPartConfigList()
    requiredParts.value = configRes.records || []
  }
  scanInput.value = ''
  message.success(`已锁定整机SN: ${barcode}`)
}

// 关键件绑定 - 扫描关键件
function onBindKeyPart() {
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
  })
  message.success(`已绑定: ${matched ? matched.partName : scanInput.value}`)
  scanInput.value = ''
}

// 关键件绑定提交
async function onBindSubmit() {
  if (boundParts.value.length === 0) { message.warning('请至少绑定一个关键件'); return }
  submitting.value = true

  // 显示扫描动画
  await showScanAnimation('正在绑定关键件...')

  records.value.unshift({
    type: '绑定', sn: mainSn.value, station: currentWs.value.name,
    time: new Date().toLocaleString('zh-CN'),
    parts: boundParts.value.map(p => p.partName),
  })

  // 显示结果弹窗
  const order = orders.value.find(o => mainSn.value.includes(o.orderNo) || o.orderNo.includes(mainSn.value))
  showScanResult('bind', '绑定成功', order?.orderNo || '', mainSn.value, boundParts.value.length, requiredParts.value.length || boundParts.value.length, 2000)

  resetForm()
  submitting.value = false
}

onMounted(async () => {
  const [lineRes, wsRes, orderRes] = await Promise.all([
    getAssemblyLineList(), getAssemblyWorkstationList(), getAssemblyWorkOrderList(),
  ])
  lines.value = lineRes.records || []
  workstations.value = wsRes.records || []
  orders.value = orderRes.records || []
})

onUnmounted(() => {
  if (scanTimer) clearTimeout(scanTimer)
  if (resultTimer) clearTimeout(resultTimer)
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); transition: opacity 0.3s; }
.section-card.disabled { opacity: 0.5; pointer-events: none; }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.step-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.step-badge { width: 24px; height: 24px; border-radius: 50%; background: #d9d9d9; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
.step-badge.active { background: #1890ff; }
.step-badge.done { background: #52c41a; }
.step-text { font-size: 15px; font-weight: 600; color: #333; flex: 1; }
.ws-info { background: #f6f8fa; border-radius: 8px; padding: 10px 12px; margin-top: 10px; }
.info-row { font-size: 13px; line-height: 22px; display: flex; align-items: center; gap: 4px; }
.info-row .label { color: #999; }
.bind-section { margin-bottom: 12px; }
.bind-label { font-size: 13px; font-weight: 500; color: #333; margin-bottom: 6px; }
.main-sn-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding: 10px; background: #f0f5ff; border-radius: 8px; }
.bound-list { margin-top: 10px; }
.bound-item { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.bound-item:last-child { border-bottom: none; }
.bound-info { flex: 1; }
.bound-name { font-size: 13px; font-weight: 500; color: #333; }
.bound-sn { font-size: 12px; color: #999; font-family: monospace; }
.record-item { display: flex; align-items: flex-start; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
.record-item:last-child { border-bottom: none; }
.record-icon { font-size: 18px; flex-shrink: 0; margin-top: 2px; }
.record-info { flex: 1; }
.record-title { font-size: 13px; font-weight: 500; color: #333; }
.record-meta { font-size: 12px; color: #999; margin-top: 2px; }
.record-parts { margin-top: 4px; display: flex; flex-wrap: wrap; gap: 4px; }

/* 扫描动画弹窗 */
.scan-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center;
  z-index: 2000; animation: fadeIn 0.2s;
}
.scan-card {
  background: #fff; border-radius: 16px; padding: 32px; text-align: center; width: 240px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}
.scan-radar { position: relative; width: 80px; height: 80px; margin: 0 auto 16px; }
.radar-ring {
  position: absolute; border: 2px solid #1890ff; border-radius: 50%;
  animation: radarPulse 1.5s ease-out infinite;
}
.ring1 { top: 0; left: 0; right: 0; bottom: 0; }
.ring2 { top: 10px; left: 10px; right: 10px; bottom: 10px; animation-delay: 0.3s; }
.ring3 { top: 20px; left: 20px; right: 20px; bottom: 20px; animation-delay: 0.6s; }
.radar-icon { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 24px; color: #1890ff; animation: radarSpin 1s linear infinite; }
.scan-text { font-size: 16px; font-weight: 600; color: #333; margin-bottom: 4px; }
.scan-sub { font-size: 12px; color: #999; }

/* 扫描结果弹窗 */
.scan-result-card {
  background: #fff; border-radius: 16px; padding: 24px 32px; text-align: center;
  width: 280px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); animation: scaleIn 0.3s ease-out;
}
.scan-result-card.success .result-icon { color: #52c41a; }
.scan-result-card.bind .result-icon { color: #faad14; }
.result-icon { font-size: 48px; margin-bottom: 8px; }
.result-title { font-size: 18px; font-weight: 700; color: #333; margin-bottom: 4px; }
.result-order { font-size: 14px; font-family: monospace; color: #1890ff; font-weight: 600; }
.result-sn { font-size: 12px; color: #999; font-family: monospace; margin-top: 2px; }
.result-count { font-size: 13px; color: #666; margin-top: 12px; }
.count-num { font-size: 20px; font-weight: 700; color: #1890ff; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
@keyframes radarPulse { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(1.5); } }
@keyframes radarSpin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
</style>
