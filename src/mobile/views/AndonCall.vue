<template>
  <div class="mobile-page">
    <!-- Step 1: 选择产线 -->
    <div class="section-card">
      <div class="step-header">
        <span class="step-badge" :class="{ active: selectedLine, done: selectedLine }">1</span>
        <span class="step-text">选择产线</span>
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
      </div>
      <a-select v-model:value="selectedWs" placeholder="请选择工位" size="large" style="width:100%" :options="wsOptions" :disabled="!selectedLine" show-search />
    </div>

    <!-- Step 3: 选择呼叫类型 -->
    <div class="section-card" :class="{ disabled: !selectedWs }">
      <div class="step-header">
        <span class="step-badge" :class="{ active: selectedWs && callType, done: callType }">3</span>
        <span class="step-text">呼叫类型</span>
      </div>
      <a-radio-group v-model:value="callType" button-style="solid" size="large" style="width:100%">
        <a-radio-button value="质量" style="flex:1;text-align:center">质量</a-radio-button>
        <a-radio-button value="设备" style="flex:1;text-align:center">设备</a-radio-button>
        <a-radio-button value="物料" style="flex:1;text-align:center">物料</a-radio-button>
        <a-radio-button value="其他" style="flex:1;text-align:center">其他</a-radio-button>
      </a-radio-group>
    </div>

    <!-- Step 4: 问题描述 -->
    <div class="section-card" :class="{ disabled: !callType }">
      <div class="step-header">
        <span class="step-badge" :class="{ active: callType }">4</span>
        <span class="step-text">问题描述</span>
      </div>
      <a-textarea v-model:value="description" :rows="4" placeholder="请简要描述异常情况..." :disabled="!callType" size="large" />
      <a-button type="primary" block size="large" :loading="submitting" :disabled="!callType || !description || !selectedWs" @click="onSubmit" style="height:48px;font-size:16px;margin-top:12px;background:#ff4d4f;border-color:#ff4d4f">
        <alert-outlined /> 发出呼叫
      </a-button>
    </div>

    <!-- 今日安灯统计 -->
    <div class="section-card">
      <div class="section-title">今日安灯</div>
      <div class="stats-row">
        <div class="stat-item"><div class="stat-num" style="color:#ff4d4f">{{ todayStats.total }}</div><div class="stat-label">总呼叫</div></div>
        <div class="stat-item"><div class="stat-num" style="color:#faad14">{{ todayStats.pending }}</div><div class="stat-label">待处理</div></div>
        <div class="stat-item"><div class="stat-num" style="color:#52c41a">{{ todayStats.closed }}</div><div class="stat-label">已关闭</div></div>
      </div>
      <div v-if="recentList.length > 0" style="margin-top:12px">
        <div v-for="a in recentList" :key="a.id" class="andon-item">
          <a-badge :status="a.status === '已关闭' ? 'success' : 'error'" />
          <div class="andon-info">
            <div class="andon-title">{{ a.callNo }} · {{ a.callType }}</div>
            <div class="andon-meta">{{ a.location }} · {{ a.createTime?.substring(11, 16) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 成功提示 -->
    <a-modal v-model:open="successVisible" :footer="null" :closable="false" centered width="300">
      <div style="text-align:center;padding:20px 0">
        <alert-outlined style="font-size:64px;color:#ff4d4f" />
        <div style="font-size:18px;font-weight:600;margin:16px 0 8px">安灯已发出</div>
        <div style="color:#999;font-size:13px">{{ successMsg }}</div>
        <a-button type="primary" block style="margin-top:20px" @click="successVisible = false">继续呼叫</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { AlertOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
import { getAssemblyLineList, getAssemblyWorkstationList } from '@/api/modules/production'
import { getAndonList, createAndon } from '@/api/modules/basic-data'

const lines = ref([])
const workstations = ref([])
const andonList = ref([])
const selectedLine = ref(null)
const selectedWs = ref(null)
const callType = ref('')
const description = ref('')
const submitting = ref(false)
const successVisible = ref(false)
const successMsg = ref('')

const lineOptions = computed(() => lines.value.map(l => ({ label: l.name, value: l.name })))
const wsOptions = computed(() => {
  if (!selectedLine.value) return []
  return workstations.value.filter(w => w.line === selectedLine.value).map(w => ({ label: `${w.name} (${w.process})`, value: `${w.line}-${w.process}-${w.name}` }))
})

const todayStats = computed(() => ({
  total: andonList.value.length,
  pending: andonList.value.filter(a => a.status !== '已关闭').length,
  closed: andonList.value.filter(a => a.status === '已关闭').length,
}))

const recentList = computed(() => andonList.value.slice(0, 5))

function onLineChange() { selectedWs.value = null }

async function onSubmit() {
  if (!callType.value || !description.value || !selectedWs.value) { message.warning('请填写完整信息'); return }
  submitting.value = true
  try {
    const location = selectedWs.value
    await createAndon({
      callNo: `AND${String(Date.now()).slice(-6)}`,
      callType: callType.value,
      line: selectedLine.value,
      location,
      description: description.value,
      status: '待处理',
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    successMsg.value = `${callType.value}异常 · ${location}`
    successVisible.value = true
    // 刷新列表
    const res = await getAndonList({ page: 1, pageSize: 999 })
    andonList.value = res.records || []
    description.value = ''
    callType.value = ''
  } catch { message.error('呼叫失败') }
  finally { submitting.value = false }
}

onMounted(async () => {
  const [lineRes, wsRes, andonRes] = await Promise.all([
    getAssemblyLineList(), getAssemblyWorkstationList(), getAndonList({ page: 1, pageSize: 999 }),
  ])
  lines.value = lineRes.records || []
  workstations.value = wsRes.records || []
  andonList.value = andonRes.records || []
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
.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.stat-item { text-align: center; padding: 8px 0; }
.stat-num { font-size: 22px; font-weight: 700; }
.stat-label { font-size: 11px; color: #999; margin-top: 2px; }
.andon-item { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.andon-item:last-child { border-bottom: none; }
.andon-info { flex: 1; }
.andon-title { font-size: 13px; font-weight: 500; color: #333; }
.andon-meta { font-size: 12px; color: #999; margin-top: 2px; }
</style>
