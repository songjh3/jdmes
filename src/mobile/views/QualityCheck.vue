<template>
  <div class="mobile-page">
    <!-- 列表视图 -->
    <template v-if="!selectedRecord">
      <!-- 筛选 -->
      <div class="section-card">
        <div class="filter-row">
          <a-select v-model:value="filterFactory" placeholder="车间" size="large" style="flex:1" allow-clear>
            <a-select-option v-for="f in factoryOptions" :key="f.value" :value="f.value">{{ f.label }}</a-select-option>
          </a-select>
          <a-select v-model:value="filterStatus" placeholder="状态" size="large" style="flex:1" allow-clear>
            <a-select-option value="检验中">检验中</a-select-option>
            <a-select-option value="已完成">已完成</a-select-option>
          </a-select>
        </div>
      </div>

      <!-- 三Tab列表 -->
      <a-tabs v-model:activeKey="activeTab" class="qc-tabs">
        <!-- IQC来料检验 -->
        <a-tab-pane key="IQC">
          <template #tab><span class="tab-label">来料检验 <a-badge :count="filteredIqc.length" :number-style="{fontSize:'10px'}" /></span></template>
          <div v-if="filteredIqc.length === 0" class="empty-hint">暂无来料检验记录</div>
          <div v-for="item in filteredIqc" :key="item.id" class="qc-card" @click="onSelectRecord(item, 'IQC')">
            <div class="qc-header">
              <span class="qc-no">{{ item.checkNo }}</span>
              <a-tag :color="item.checkResult === '合格' ? 'success' : item.checkResult === '不合格' ? 'error' : item.status === '检验中' ? 'processing' : 'default'" size="small">
                {{ item.status === '检验中' ? '待检验' : item.checkResult }}
              </a-tag>
            </div>
            <div class="qc-body">
              <div class="qc-material">{{ item.materialName }}</div>
              <div class="qc-meta">{{ item.supplier }} · {{ item.checkType }} · {{ item.qty }}件</div>
            </div>
          </div>
        </a-tab-pane>

        <!-- IPQC过程检验 -->
        <a-tab-pane key="IPQC">
          <template #tab><span class="tab-label">过程检验 <a-badge :count="filteredIpqc.length" :number-style="{fontSize:'10px'}" /></span></template>
          <div v-if="filteredIpqc.length === 0" class="empty-hint">暂无过程检验记录</div>
          <div v-for="item in filteredIpqc" :key="item.id" class="qc-card" @click="onSelectRecord(item, 'IPQC')">
            <div class="qc-header">
              <span class="qc-no">{{ item.checkNo }}</span>
              <a-tag :color="item.result === '合格' ? 'success' : item.result === '不合格' ? 'error' : item.checkStatus === '检验中' ? 'processing' : 'default'" size="small">
                {{ item.checkStatus === '检验中' ? '待检验' : item.result }}
              </a-tag>
            </div>
            <div class="qc-body">
              <div class="qc-material">{{ item.materialName }}</div>
              <div class="qc-meta">{{ item.workOrder }} · {{ item.checkType }} · {{ item.process }} · {{ item.factory }}</div>
            </div>
            <div class="qc-footer" v-if="item.sampleCount">
              <span class="sample-hint">
                <a-tag :color="item.checkMode === 'quantitative' ? 'blue' : 'default'" size="small" style="margin-right:4px">{{ item.checkMode === 'quantitative' ? '定量' : '定性' }}</a-tag>
                共 {{ item.sampleCount }} 个样板，左右滑动录入
              </span>
              <right-outlined style="font-size:10px;color:#999" />
            </div>
          </div>
        </a-tab-pane>

        <!-- OQC检验 -->
        <a-tab-pane key="OQC">
          <template #tab><span class="tab-label">OQC检验 <a-badge :count="filteredOqc.length" :number-style="{fontSize:'10px'}" /></span></template>
          <div v-if="filteredOqc.length === 0" class="empty-hint">暂无OQC检验记录</div>
          <div v-for="item in filteredOqc" :key="item.id" class="qc-card" @click="onSelectRecord(item, 'OQC')">
            <div class="qc-header">
              <span class="qc-no">{{ item.checkNo }}</span>
              <a-tag :color="item.checkResult === '合格' ? 'success' : item.checkResult === '不合格' ? 'error' : item.status === '检验中' ? 'processing' : 'default'" size="small">
                {{ item.status === '检验中' ? '待检验' : item.checkResult }}
              </a-tag>
            </div>
            <div class="qc-body">
              <div class="qc-material">{{ item.materialName }}</div>
              <div class="qc-meta">{{ item.workOrder }} · {{ item.qty }}台</div>
            </div>
            <div class="qc-footer" v-if="item.sampleCount">
              <span class="sample-hint">
                <a-tag :color="item.checkMode === 'quantitative' ? 'blue' : 'default'" size="small" style="margin-right:4px">{{ item.checkMode === 'quantitative' ? '定量' : '定性' }}</a-tag>
                共 {{ item.sampleCount }} 个样板，左右滑动录入
              </span>
              <right-outlined style="font-size:10px;color:#999" />
            </div>
          </div>
        </a-tab-pane>
      </a-tabs>
    </template>

    <!-- 详情/录入视图 -->
    <template v-else>
      <div class="section-card">
        <div class="detail-header">
          <a-button size="small" @click="selectedRecord = null"><left-outlined /> 返回列表</a-button>
          <a-space>
            <a-tag v-if="selectedRecord.checkMode" :color="selectedRecord.checkMode === 'quantitative' ? 'blue' : 'default'" size="small">{{ selectedRecord.checkMode === 'quantitative' ? '定量检验' : '定性检验' }}</a-tag>
            <a-tag :color="recordType === 'IQC' ? 'blue' : recordType === 'IPQC' ? 'purple' : 'orange'" size="small">{{ recordType }}</a-tag>
          </a-space>
        </div>
        <div class="detail-info">
          <div class="info-row"><span class="label">检验单号：</span><span>{{ selectedRecord.checkNo }}</span></div>
          <div class="info-row"><span class="label">物料：</span><span>{{ selectedRecord.materialName }}</span></div>
          <div class="info-row"><span class="label">规格：</span><span>{{ selectedRecord.spec }}</span></div>
          <div class="info-row"><span class="label">数量：</span><span>{{ selectedRecord.qty }}</span></div>
          <div class="info-row" v-if="selectedRecord.supplier"><span class="label">供应商：</span><span>{{ selectedRecord.supplier }}</span></div>
          <div class="info-row" v-if="selectedRecord.workOrder"><span class="label">工单：</span><span>{{ selectedRecord.workOrder }}</span></div>
          <div class="info-row" v-if="selectedRecord.factory"><span class="label">车间：</span><span>{{ selectedRecord.factory }}</span></div>
        </div>
      </div>

      <!-- 样板滑动区域 -->
      <div v-if="sampleCount > 1" class="section-card">
        <div class="sample-nav">
          <a-button size="small" :disabled="currentSample <= 0" @click="currentSample--"><left-outlined /></a-button>
          <span class="sample-title">样板 {{ currentSample + 1 }} / {{ sampleCount }}</span>
          <a-button size="small" :disabled="currentSample >= sampleCount - 1" @click="currentSample++"><right-outlined /></a-button>
        </div>
        <div class="sample-dots">
          <span v-for="i in sampleCount" :key="i" class="dot" :class="{ active: i - 1 === currentSample, done: samples[i - 1]?.result, scanned: samples[i - 1]?.barcode }"></span>
        </div>
      </div>

      <!-- 检验结果录入 -->
      <div class="section-card">
        <div class="section-title">{{ sampleCount > 1 ? `样板 ${currentSample + 1} 检验` : '检验结果' }}</div>

        <!-- 条码采集 -->
        <a-form layout="vertical">
          <a-form-item label="样板条码">
            <a-input v-model:value="currentSampleBarcode" size="large" placeholder="扫描或输入样板条码">
              <template #prefix><scan-outlined style="color:#1890ff" /></template>
            </a-input>
            <div v-if="currentSampleBarcode" class="barcode-hint">
              <check-circle-outlined style="color:#52c41a;margin-right:4px" /> 已采集
            </div>
          </a-form-item>
        </a-form>

        <!-- 定量检验：测量值输入 -->
        <template v-if="isQuantitative && checkItems.length > 0">
          <div class="measure-title">定量检测项</div>
          <div v-for="(item, idx) in checkItems" :key="idx" class="measure-item">
            <div class="measure-header">
              <span class="measure-name">{{ item.name }}</span>
              <span class="measure-range">
                标准: {{ item.target }}{{ item.unit }}
                <template v-if="item.min !== null && item.max !== null"> ({{ item.min }}~{{ item.max }})</template>
                <template v-else-if="item.min !== null"> (≥{{ item.min }})</template>
                <template v-else-if="item.max !== null"> (≤{{ item.max }})</template>
              </span>
            </div>
            <div class="measure-input-row">
              <a-input-number
                :value="getMeasureValue(idx)"
                @update:value="(v) => setMeasureValue(idx, v)"
                size="large"
                :placeholder="`输入${item.name}`"
                :step="item.target >= 10 ? 1 : 0.1"
                style="flex:1"
              />
              <span class="measure-unit">{{ item.unit }}</span>
              <a-tag :color="getMeasureStatus(idx)" size="small" v-if="getMeasureValue(idx) !== null && getMeasureValue(idx) !== undefined">
                {{ getMeasureStatusText(idx) }}
              </a-tag>
            </div>
          </div>
          <div class="auto-judge-hint" v-if="hasMeasureValues">
            <info-circle-outlined style="margin-right:4px" />
            系统根据测量值自动判定：{{ autoJudgeResult === '合格' ? '全部合格 ✓' : '存在不合格项 ✗' }}
          </div>
        </template>

        <!-- 定性检验：合格/不合格 -->
        <a-form layout="vertical">
          <a-form-item :label="isQuantitative ? '综合判定' : '检验结果'">
            <a-radio-group v-model:value="currentSampleResult" size="large" style="width:100%">
              <a-radio-button value="合格" style="flex:1;text-align:center;color:#52c41a">合格</a-radio-button>
              <a-radio-button value="不合格" style="flex:1;text-align:center;color:#ff4d4f">不合格</a-radio-button>
            </a-radio-group>
          </a-form-item>
          <a-form-item v-if="currentSampleResult === '不合格'" label="缺陷描述">
            <a-textarea v-model:value="currentSampleDefect" :rows="3" placeholder="请描述缺陷情况" />
          </a-form-item>
          <a-form-item v-if="currentSampleResult === '不合格'" label="不良数量">
            <a-input-number v-model:value="currentSampleDefectQty" :min="1" style="width:100%" size="large" />
          </a-form-item>
        </a-form>

        <a-button v-if="sampleCount > 1 && currentSample < sampleCount - 1" block size="large" @click="onNextSample" style="height:44px">
          下一个样板 <right-outlined />
        </a-button>
        <a-button v-else type="primary" block size="large" :loading="submitting" :disabled="!currentSampleResult || !currentSampleBarcode" @click="onSubmit" style="height:48px;font-size:16px;margin-top:8px">
          <check-circle-outlined /> 提交全部检验结果
        </a-button>
      </div>
    </template>

    <!-- 成功提示 -->
    <a-modal v-model:open="successVisible" :footer="null" :closable="false" centered width="300">
      <div style="text-align:center;padding:20px 0">
        <check-circle-outlined style="font-size:64px;color:#52c41a" />
        <div style="font-size:18px;font-weight:600;margin:16px 0 8px">检验提交成功</div>
        <div style="color:#999;font-size:13px">{{ successMsg }}</div>
        <a-button type="primary" block style="margin-top:20px" @click="onBackToList">返回列表</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, LeftOutlined, RightOutlined, ScanOutlined, InfoCircleOutlined } from '@ant-design/icons-vue'
import { getIncomingInspectionList, getProcessInspectionList, getOqcInspectionList } from '@/api/modules/quality'

const activeTab = ref('IQC')
const filterFactory = ref('')
const filterStatus = ref('')
const selectedRecord = ref(null)
const recordType = ref('')
const submitting = ref(false)
const successVisible = ref(false)
const successMsg = ref('')

// 样板相关
const currentSample = ref(0)
const samples = ref([])

const iqcList = ref([])
const processList = ref([])
const oqcList = ref([])

const factoryOptions = [
  { label: '全部车间', value: '' },
  { label: '钣金车间', value: '钣金车间' },
  { label: '总装车间', value: '总装车间' },
]

const filteredIqc = computed(() => {
  let list = iqcList.value
  if (filterStatus.value) list = list.filter(r => (r.status === '检验中' ? '待检验' : r.checkResult) === filterStatus.value)
  return list
})

const filteredIpqc = computed(() => {
  let list = processList.value
  if (filterFactory.value) list = list.filter(r => r.factory === filterFactory.value)
  if (filterStatus.value) list = list.filter(r => (r.checkStatus === '检验中' ? '待检验' : r.result) === filterStatus.value)
  return list
})

const filteredOqc = computed(() => {
  let list = oqcList.value
  if (filterStatus.value) list = list.filter(r => (r.status === '检验中' ? '待检验' : r.checkResult) === filterStatus.value)
  return list
})

const sampleCount = computed(() => {
  if (!selectedRecord.value) return 0
  if (recordType.value === 'IQC') return selectedRecord.value.checkType === '全检' ? selectedRecord.value.qty : Math.min(5, Math.ceil(selectedRecord.value.qty * 0.05))
  return selectedRecord.value.sampleCount || Math.min(5, Math.ceil((selectedRecord.value.qty || 10) * 0.1))
})

const currentSampleResult = computed({
  get: () => samples.value[currentSample.value]?.result || '',
  set: (val) => {
    if (!samples.value[currentSample.value]) samples.value[currentSample.value] = { barcode: '', result: '', defect: '', defectQty: 1 }
    samples.value[currentSample.value].result = val
  }
})
const currentSampleBarcode = computed({
  get: () => samples.value[currentSample.value]?.barcode || '',
  set: (val) => {
    if (!samples.value[currentSample.value]) samples.value[currentSample.value] = { barcode: '', result: '', defect: '', defectQty: 1 }
    samples.value[currentSample.value].barcode = val
  }
})
const currentSampleDefect = computed({
  get: () => samples.value[currentSample.value]?.defect || '',
  set: (val) => { if (samples.value[currentSample.value]) samples.value[currentSample.value].defect = val }
})
const currentSampleDefectQty = computed({
  get: () => samples.value[currentSample.value]?.defectQty || 1,
  set: (val) => { if (samples.value[currentSample.value]) samples.value[currentSample.value].defectQty = val }
})

// 定量检验相关
const isQuantitative = computed(() => selectedRecord.value?.checkMode === 'quantitative')
const checkItems = computed(() => selectedRecord.value?.checkItems || [])

const hasMeasureValues = computed(() => {
  const measures = samples.value[currentSample.value]?.measures || []
  return measures.some(v => v !== null && v !== undefined)
})

const autoJudgeResult = computed(() => {
  const measures = samples.value[currentSample.value]?.measures || []
  const items = checkItems.value
  for (let i = 0; i < items.length; i++) {
    const v = measures[i]
    if (v === null || v === undefined) continue
    const item = items[i]
    if (item.min !== null && v < item.min) return '不合格'
    if (item.max !== null && v > item.max) return '不合格'
  }
  return '合格'
})

function getMeasureValue(idx) {
  return samples.value[currentSample.value]?.measures?.[idx] ?? null
}

function setMeasureValue(idx, val) {
  if (!samples.value[currentSample.value]) return
  if (!samples.value[currentSample.value].measures) samples.value[currentSample.value].measures = []
  samples.value[currentSample.value].measures[idx] = val
  // 自动判定
  const result = autoJudgeResult.value
  if (samples.value[currentSample.value]) {
    samples.value[currentSample.value].result = result
  }
}

function getMeasureStatus(idx) {
  const v = getMeasureValue(idx)
  if (v === null || v === undefined) return 'default'
  const item = checkItems.value[idx]
  if (!item) return 'default'
  if (item.min !== null && v < item.min) return 'error'
  if (item.max !== null && v > item.max) return 'error'
  return 'success'
}

function getMeasureStatusText(idx) {
  const status = getMeasureStatus(idx)
  if (status === 'error') return '不合格'
  if (status === 'success') return '合格'
  return ''
}

function onSelectRecord(item, type) {
  selectedRecord.value = item
  recordType.value = type
  currentSample.value = 0
  // 初始化样板数据
  const count = type === 'IQC' ? (item.checkType === '全检' ? item.qty : Math.min(5, Math.ceil(item.qty * 0.05))) : (item.sampleCount || Math.min(5, Math.ceil((item.qty || 10) * 0.1)))
  samples.value = Array.from({ length: count }, () => ({ barcode: '', result: '', defect: '', defectQty: 1, measures: [] }))
}

function onNextSample() {
  if (!samples.value[currentSample.value]?.barcode) {
    message.warning('请先扫描样板条码')
    return
  }
  if (!samples.value[currentSample.value]?.result) {
    message.warning('请先选择检验结果')
    return
  }
  currentSample.value++
}

async function onSubmit() {
  // 检查所有样板是否已扫码
  const unscanned = samples.value.filter(s => !s.barcode)
  if (unscanned.length > 0) { message.warning(`还有 ${unscanned.length} 个样板未扫码`); return }
  if (!currentSampleResult.value) { message.warning('请选择检验结果'); return }
  submitting.value = true
  await new Promise(r => setTimeout(r, 500))
  const passCount = samples.value.filter(s => s.result === '合格').length
  const failCount = samples.value.filter(s => s.result === '不合格').length
  const scannedCount = samples.value.filter(s => s.barcode).length
  successMsg.value = `${selectedRecord.value.checkNo} · 已扫码${scannedCount}件 · 合格${passCount}件 · 不合格${failCount}件`
  successVisible.value = true
  submitting.value = false
}

function onBackToList() {
  successVisible.value = false
  selectedRecord.value = null
}

// 切换tab时清空筛选
watch(activeTab, () => { filterFactory.value = ''; filterStatus.value = '' })

onMounted(async () => {
  const [iqcRes, pqcRes, oqcRes] = await Promise.all([
    getIncomingInspectionList({ page: 1, pageSize: 999 }),
    getProcessInspectionList({ page: 1, pageSize: 999 }),
    getOqcInspectionList({ page: 1, pageSize: 999 }),
  ])
  iqcList.value = iqcRes.records || []
  processList.value = pqcRes.records || []
  oqcList.value = oqcRes.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.filter-row { display: flex; gap: 8px; }
.qc-tabs :deep(.ant-tabs-nav) { margin-bottom: 0; }
.tab-label { font-size: 13px; }
.qc-card { background: #fafafa; border-radius: 8px; padding: 12px; margin-bottom: 8px; cursor: pointer; border: 1px solid #f0f0f0; transition: all 0.2s; }
.qc-card:active { border-color: #1890ff; background: #f0f5ff; }
.qc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
.qc-no { font-size: 13px; font-weight: 600; font-family: monospace; }
.qc-body { margin-bottom: 4px; }
.qc-material { font-size: 13px; color: #333; }
.qc-meta { font-size: 12px; color: #999; margin-top: 2px; }
.qc-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; padding-top: 6px; border-top: 1px solid #f0f0f0; }
.sample-hint { font-size: 11px; color: #faad14; }
.empty-hint { text-align: center; padding: 24px; color: #999; font-size: 13px; }
.detail-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.detail-info { background: #f6f8fa; border-radius: 8px; padding: 12px; }
.info-row { font-size: 13px; line-height: 24px; display: flex; }
.info-row .label { color: #999; width: 70px; flex-shrink: 0; }
.sample-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.sample-title { font-size: 14px; font-weight: 600; color: #333; }
.sample-dots { display: flex; justify-content: center; gap: 6px; margin-bottom: 4px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: #d9d9d9; transition: all 0.3s; }
.dot.active { background: #1890ff; width: 20px; border-radius: 4px; }
.dot.done { background: #52c41a; }
.dot.scanned { background: #1890ff; }
.dot.scanned.done { background: #52c41a; }
.barcode-hint { font-size: 12px; color: #52c41a; margin-top: 4px; display: flex; align-items: center; }
.measure-title { font-size: 14px; font-weight: 600; color: #333; margin: 12px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #f0f0f0; }
.measure-item { background: #f6f8fa; border-radius: 8px; padding: 10px 12px; margin-bottom: 8px; }
.measure-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.measure-name { font-size: 13px; font-weight: 500; color: #333; }
.measure-range { font-size: 11px; color: #999; }
.measure-input-row { display: flex; align-items: center; gap: 8px; }
.measure-unit { font-size: 13px; color: #666; min-width: 40px; }
.auto-judge-hint { font-size: 12px; color: #1890ff; padding: 8px 10px; background: #e6f7ff; border-radius: 6px; margin-top: 8px; display: flex; align-items: center; }
</style>
