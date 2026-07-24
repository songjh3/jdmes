<template>
  <div class="mobile-page">
    <!-- 扫码区域 -->
    <div class="section-card scan-card">
      <div class="scan-icon-wrapper">
        <scan-outlined class="scan-icon" />
      </div>
      <a-input v-model:value="scanInput" size="large" placeholder="扫描整机SN条码" @press-enter="onScan" autofocus>
        <template #prefix><scan-outlined style="color:#1890ff" /></template>
      </a-input>
      <div class="scan-hint">对准条码扫描或手动输入SN码</div>
    </div>

    <!-- 已换绑记录 -->
    <div class="section-card" v-if="historyList.length > 0">
      <div class="section-title">换绑记录 ({{ historyList.length }})</div>
      <div v-for="(r, idx) in historyList" :key="idx" class="history-item">
        <div class="history-icon"><link-outlined style="color:#52c41a" /></div>
        <div class="history-info">
          <div class="history-title">{{ r.materialName }} · {{ r.sn }}</div>
          <div class="history-meta">{{ r.orderNo }} · {{ r.time }}</div>
        </div>
      </div>
    </div>

    <!-- 弹窗：识别结果 + 换绑操作 -->
    <a-modal v-model:open="showBindModal" :title="null" :footer="null" :closable="false" centered width="340" :body-style="{ padding: '0' }">
      <div class="bind-modal">
        <!-- 产品信息 -->
        <div class="bind-header">
          <check-circle-outlined style="font-size:36px;color:#1890ff" />
          <div class="bind-title">识别成功</div>
        </div>
        <div class="bind-info">
          <div class="info-row"><span class="label">工单号</span><span class="val">{{识别结果.orderNo }}</span></div>
          <div class="info-row"><span class="label">物料号</span><span class="val">{{ 识别结果.materialNo }}</span></div>
          <div class="info-row"><span class="label">物料名称</span><span class="val">{{ 识别结果.materialName }}</span></div>
          <div class="info-row"><span class="label">SN码</span><span class="val" style="font-family:monospace;color:#1890ff">{{ 识别结果.sn }}</span></div>
        </div>

        <a-divider style="margin:12px 0">换绑新关键件</a-divider>

        <!-- 新关键件扫描 -->
        <div class="bind-scan">
          <a-input v-model:value="newPartInput" size="large" placeholder="扫描或输入新关键件条码" @press-enter="onScanNewPart">
            <template #prefix><link-outlined style="color:#faad14" /></template>
          </a-input>
        </div>

        <!-- 已绑定新关键件列表 -->
        <div v-if="boundParts.length > 0" class="bound-list">
          <div v-for="(p, idx) in boundParts" :key="idx" class="bound-item">
            <check-circle-outlined style="color:#52c41a;font-size:14px" />
            <span class="bound-name">{{ p.partName }}</span>
            <span class="bound-sn">{{ p.sn }}</span>
            <a-button type="link" danger size="small" @click="boundParts.splice(idx, 1)">移除</a-button>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="bind-actions">
          <a-button block size="large" @click="onCancel">取消</a-button>
          <a-button type="primary" block size="large" :disabled="boundParts.length === 0" :loading="submitting" @click="onSubmit">
            确认换绑 ({{ boundParts.length }}件)
          </a-button>
        </div>
      </div>
    </a-modal>

    <!-- 换绑成功 -->
    <a-modal v-model:open="showSuccess" :footer="null" :closable="false" centered width="300">
      <div style="text-align:center;padding:20px 0">
        <check-circle-outlined style="font-size:64px;color:#52c41a" />
        <div style="font-size:18px;font-weight:600;margin:16px 0 8px">换绑成功</div>
        <div style="color:#999;font-size:13px">SN: {{ successSn }}</div>
        <div style="color:#999;font-size:13px">换绑 {{ successCount }} 个关键件</div>
        <a-button type="primary" block style="margin-top:20px" @click="showSuccess = false">继续扫描</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, ScanOutlined, LinkOutlined } from '@ant-design/icons-vue'
import { getAssemblyWorkOrderList, getAssemblyKeyPartList } from '@/api/modules/production'
import { getProductKeyPartConfigList } from '@/api/modules/basic-data'

const scanInput = ref('')
const showBindModal = ref(false)
const 识别结果 = ref({ orderNo: '', materialNo: '', materialName: '', sn: '' })
const newPartInput = ref('')
const boundParts = ref([])
const requiredParts = ref([])
const submitting = ref(false)
const showSuccess = ref(false)
const successSn = ref('')
const successCount = ref(0)
const historyList = ref([])

const orders = ref([])

async function onScan() {
  if (!scanInput.value) return
  const barcode = scanInput.value

  // 模拟识别：从工单列表匹配
  const order = orders.value.find(o =>
    barcode.includes(o.orderNo) || o.orderNo.includes(barcode) ||
    barcode.includes(o.materialNo) || o.materialNo.includes(barcode)
  )

  // 显示识别结果
  识别结果.value = {
    orderNo: order?.orderNo || '未匹配工单',
    materialNo: order?.materialNo || '',
    materialName: order?.materialName || '',
    sn: barcode,
  }

  // 加载需要绑定的关键件
  if (order) {
    const configRes = await getProductKeyPartConfigList({ productNo: order.materialNo })
    requiredParts.value = configRes.records || []
    // 加载当前已绑定的
    const kpRes = await getAssemblyKeyPartList({ workOrder: order.orderNo })
    boundParts.value = (kpRes.records || []).map(r => ({
      sn: r.batchNo || r.partNo, partName: r.partName, partNo: r.partNo,
    }))
  } else {
    requiredParts.value = []
    boundParts.value = []
  }

  showBindModal.value = true
  scanInput.value = ''
}

function onScanNewPart() {
  if (!newPartInput.value) return
  if (boundParts.value.some(p => p.sn === newPartInput.value)) {
    message.warning('该关键件已绑定')
    newPartInput.value = ''
    return
  }
  // 尝试匹配关键件名称
  const matched = requiredParts.value.find(r => newPartInput.value.toUpperCase().includes(r.keyPartNo.toUpperCase()))
  boundParts.value.push({
    sn: newPartInput.value,
    partName: matched ? matched.keyPartName : '关键件',
    partNo: matched ? matched.keyPartNo : '',
  })
  message.success(`已添加: ${matched ? matched.keyPartName : newPartInput.value}`)
  newPartInput.value = ''
}

function onCancel() {
  showBindModal.value = false
  boundParts.value = []
  newPartInput.value = ''
}

async function onSubmit() {
  if (boundParts.value.length === 0) { message.warning('请至少换绑一个关键件'); return }
  submitting.value = true
  await new Promise(r => setTimeout(r, 500))
  successSn.value = 识别结果.value.sn
  successCount.value = boundParts.value.length
  // 记录到历史
  historyList.value.unshift({
    sn:识别结果.value.sn, orderNo:识别结果.value.orderNo, materialName:识别结果.value.materialName,
    time: new Date().toLocaleString('zh-CN'),
  })
  showBindModal.value = false
  showSuccess.value = true
  boundParts.value = []
  newPartInput.value = ''
  submitting.value = false
}

onMounted(async () => {
  const res = await getAssemblyWorkOrderList({ page: 1, pageSize: 999 })
  orders.value = res.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.scan-card { text-align: center; padding: 24px 16px; }
.scan-icon-wrapper { margin-bottom: 16px; }
.scan-icon { font-size: 48px; color: #1890ff; animation: pulse 2s infinite; }
.scan-hint { font-size: 12px; color: #999; margin-top: 8px; }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }

.history-item { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.history-item:last-child { border-bottom: none; }
.history-icon { font-size: 16px; flex-shrink: 0; }
.history-info { flex: 1; }
.history-title { font-size: 13px; font-weight: 500; color: #333; }
.history-meta { font-size: 12px; color: #999; margin-top: 2px; }

/* 弹窗样式 */
.bind-modal { padding: 20px; }
.bind-header { text-align: center; margin-bottom: 12px; }
.bind-title { font-size: 16px; font-weight: 600; color: #333; margin-top: 8px; }
.bind-info { background: #f6f8fa; border-radius: 8px; padding: 12px; }
.bind-info .info-row { display: flex; justify-content: space-between; font-size: 13px; line-height: 24px; }
.bind-info .label { color: #999; }
.bind-info .val { color: #333; font-weight: 500; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bind-scan { margin-bottom: 12px; }
.bound-list { max-height: 150px; overflow-y: auto; margin-bottom: 12px; }
.bound-item { display: flex; align-items: center; gap: 6px; padding: 6px 0; border-bottom: 1px solid #f0f0f0; font-size: 13px; }
.bound-item:last-child { border-bottom: none; }
.bound-name { flex: 1; color: #333; }
.bound-sn { color: #999; font-family: monospace; font-size: 12px; }
.bind-actions { display: flex; gap: 8px; }
.bind-actions .ant-btn { flex: 1; }
</style>
