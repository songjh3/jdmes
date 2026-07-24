<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="呼叫编号"><a-input v-model:value="query.callNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="产线"><a-select v-model:value="query.line" placeholder="全部" style="width:140px" :options="[{label:'全部',value:''},...lineOptions]" allow-clear /></a-form-item>
      <a-form-item label="类型"><a-select v-model:value="query.callType" placeholder="全部" style="width:120px" :options="typeOptions" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">发起呼叫</a-button></template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <a-badge :status="record.status === '待处理' ? 'error' : record.status === '处理中' ? 'processing' : 'success'" :text="record.status" />
          </template>
          <template v-if="column.dataIndex === 'callType'"><a-tag :color="typeColorMap[record.callType] || 'default'">{{ record.callType }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-button v-if="record.status !== '已关闭'" type="link" size="small" @click="onProcess(record)">处理</a-button>
            <a-button v-else type="link" size="small" disabled>已关闭</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 发起呼叫弹窗 - 引导式选择 -->
    <a-modal v-model:open="createVisible" title="发起安灯呼叫" @ok="onCreateSubmit" :confirm-loading="submitting" width="600">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="呼叫编号"><a-input v-model:value="createForm.callNo" disabled /></a-form-item></a-col>
          <a-col :span="12">
            <a-form-item label="呼叫类型" :rules="[{ required: true, message: '请选择呼叫类型' }]">
              <a-select v-model:value="createForm.callType" placeholder="请选择类型" :options="typeOptions.filter(o => o.value)" />
            </a-form-item>
          </a-col>
        </a-row>

        <!-- 引导式位置选择 -->
        <div class="guide-section">
          <div class="guide-title"><environment-outlined /><span>呼叫位置（按顺序选择）</span></div>

          <!-- Step 1: 产线 -->
          <div class="guide-step" :class="{ active: createForm._line, done: createForm._line }">
            <div class="step-badge">1</div>
            <div class="step-body">
              <div class="step-label">选择产线</div>
              <a-select v-model:value="createForm._line" placeholder="第一步：选择产线" :options="lineOptions" size="large" style="width:100%" @change="onCreateLineChange" />
            </div>
          </div>

          <!-- Step 2: 工序 -->
          <div class="guide-step" :class="{ active: createForm._line && createForm._process, done: createForm._process, disabled: !createForm._line }">
            <div class="step-badge">2</div>
            <div class="step-body">
              <div class="step-label">选择工序 <span v-if="createForm._line" class="step-hint">（该产线可用工序）</span></div>
              <a-select v-model:value="createForm._process" placeholder="第二步：选择工序" :options="createLineProcessOptions" :disabled="!createForm._line" size="large" style="width:100%" show-search @change="onCreateProcessChange" />
            </div>
          </div>

          <!-- Step 3: 工位 -->
          <div class="guide-step" :class="{ active: createForm.location, done: createForm.location, disabled: !createForm._process }">
            <div class="step-badge">3</div>
            <div class="step-body">
              <div class="step-label">选择工位 <span v-if="createForm._process" class="step-hint">（该工序对应工位）</span></div>
              <a-select v-model:value="createForm.location" placeholder="第三步：选择工位" :options="createGuideWsOptions" :disabled="!createForm._process" size="large" style="width:100%" show-search />
            </div>
          </div>
        </div>

        <a-form-item label="问题描述" :rules="[{ required: true, message: '请描述问题' }]" style="margin-top:12px">
          <a-textarea v-model:value="createForm.description" :rows="3" placeholder="请简要描述异常情况" />
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 处理安灯弹窗 -->
    <a-modal v-model:open="processVisible" title="处理安灯" @ok="onProcessSubmit" :confirm-loading="processSubmitting" width="650">
      <template v-if="processData.id">
        <!-- 原始信息（只读） -->
        <a-descriptions :column="2" bordered size="small" style="margin-bottom:16px">
          <a-descriptions-item label="呼叫编号">{{ processData.callNo }}</a-descriptions-item>
          <a-descriptions-item label="呼叫类型"><a-tag :color="typeColorMap[processData.callType]">{{ processData.callType }}</a-tag></a-descriptions-item>
          <a-descriptions-item label="呼叫位置" :span="2">{{ processData.location }}</a-descriptions-item>
          <a-descriptions-item label="问题描述" :span="2">{{ processData.description }}</a-descriptions-item>
          <a-descriptions-item label="呼叫时间">{{ processData.createTime }}</a-descriptions-item>
          <a-descriptions-item label="当前状态"><a-badge :status="processData.status === '待处理' ? 'error' : 'processing'" :text="processData.status" /></a-descriptions-item>
        </a-descriptions>

        <a-divider>处理信息</a-divider>

        <a-form layout="vertical">
          <a-row :gutter="16">
            <a-col :span="12"><a-form-item label="处理人" :rules="[{ required: true, message: '请输入处理人' }]"><a-input v-model:value="processForm.handler" placeholder="请输入处理人" /></a-form-item></a-col>
            <a-col :span="12"><a-form-item label="处理耗时(分钟)"><a-input-number v-model:value="processForm.duration" :min="0" style="width:100%" placeholder="处理耗时" /></a-form-item></a-col>
          </a-row>
          <a-form-item label="处理方案" :rules="[{ required: true, message: '请选择处理方案' }]">
            <a-select v-model:value="processForm.action" placeholder="请选择处理方案" :options="actionOptions" />
          </a-form-item>
          <a-form-item label="处理结果" :rules="[{ required: true, message: '请填写处理结果' }]">
            <a-textarea v-model:value="processForm.result" :rows="3" placeholder="请详细描述处理结果" />
          </a-form-item>
          <a-form-item label="备注"><a-textarea v-model:value="processForm.remark" :rows="2" placeholder="其他备注信息" /></a-form-item>
        </a-form>
      </template>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { EnvironmentOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getAndonList, createAndon, resolveAndon } from '@/api/modules/basic-data'
import { getAssemblyLineList, getAssemblyWorkstationList } from '@/api/modules/production'

/* ===== 查询 ===== */
const query = reactive({ callNo: '', status: '', callType: '', line: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待处理', value: '待处理' },
  { label: '处理中', value: '处理中' }, { label: '已关闭', value: '已关闭' },
]
const typeOptions = [
  { label: '全部', value: '' }, { label: '质量', value: '质量' },
  { label: '设备', value: '设备' }, { label: '物料', value: '物料' }, { label: '其他', value: '其他' },
]
const typeColorMap = { '质量': 'purple', '设备': 'orange', '物料': 'cyan', '其他': 'default' }
const actionOptions = [
  { label: '现场修复', value: '现场修复' },
  { label: '更换备件', value: '更换备件' },
  { label: '调整参数', value: '调整参数' },
  { label: '通知供应商', value: '通知供应商' },
  { label: '转交维修', value: '转交维修' },
  { label: '暂停产线', value: '暂停产线' },
]

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAndonList)

const columns = [
  { title: '呼叫编号', dataIndex: 'callNo', width: 140 },
  { title: '类型', dataIndex: 'callType', width: 80 },
  { title: '产线', dataIndex: 'line', width: 110 },
  { title: '呼叫位置', dataIndex: 'location', width: 200 },
  { title: '问题描述', dataIndex: 'description', ellipsis: true },
  { title: '呼叫时间', dataIndex: 'createTime', width: 170 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

/* ===== 工位数据 ===== */
const workstationData = ref([])
const lineOptions = ref([])

/* ===== 发起呼叫 - 引导式 ===== */
const createVisible = ref(false)
const submitting = ref(false)
const createForm = reactive({ callNo: '', callType: '', location: '', description: '', _line: '', _process: '' })

const createLineProcessOptions = computed(() => {
  if (!createForm._line) return []
  const processes = [...new Set(workstationData.value.filter(w => w.line === createForm._line && w.process).map(w => w.process))]
  return processes.map(p => ({ label: p, value: p }))
})

const createGuideWsOptions = computed(() => {
  if (!createForm._line || !createForm._process) return []
  return workstationData.value.filter(w => w.line === createForm._line && w.process === createForm._process).map(w => ({ label: `${w.name} (${w.process})`, value: `${w.line}-${w.process}-${w.name}` }))
})

function onCreateLineChange() { createForm._process = ''; createForm.location = '' }
function onCreateProcessChange() { createForm.location = '' }

function onAdd() {
  Object.assign(createForm, { callNo: `AND${String(Date.now()).slice(-6)}`, callType: '', location: '', description: '', _line: '', _process: '' })
  createVisible.value = true
}

async function onCreateSubmit() {
  if (!createForm.callType || !createForm.location || !createForm.description) {
    message.warning('请完成类型选择、位置选择，并填写问题描述')
    return
  }
  submitting.value = true
  try {
    await createAndon({
      callNo: createForm.callNo,
      callType: createForm.callType,
      line: createForm._line,
      location: createForm.location,
      description: createForm.description,
      status: '待处理',
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    message.success('安灯呼叫已发出')
    createVisible.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

/* ===== 处理安灯 ===== */
const processVisible = ref(false)
const processSubmitting = ref(false)
const processData = reactive({})
const processForm = reactive({ handler: '', action: '', result: '', remark: '', duration: 0 })

function onProcess(record) {
  Object.assign(processData, record)
  Object.assign(processForm, { handler: '', action: '', result: '', remark: '', duration: 0 })
  processVisible.value = true
}

async function onProcessSubmit() {
  if (!processForm.handler || !processForm.action || !processForm.result) {
    message.warning('请填写处理人、处理方案和处理结果')
    return
  }
  processSubmitting.value = true
  try {
    await resolveAndon(processData.id, {
      status: '已关闭',
      handler: processForm.handler,
      resolveAction: processForm.action,
      resolveResult: processForm.result,
      resolveRemark: processForm.remark,
      resolveDuration: processForm.duration,
      resolveTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    message.success('安灯已关闭处理')
    processVisible.value = false
    onRefresh()
  } catch {} finally { processSubmitting.value = false }
}

/* ===== 初始化 ===== */
onMounted(async () => {
  const [lineRes, wsRes] = await Promise.all([
    getAssemblyLineList({ page: 1, pageSize: 999 }),
    getAssemblyWorkstationList({ page: 1, pageSize: 999 }),
  ])
  lineOptions.value = (lineRes.records || []).map(r => ({ label: r.name, value: r.name }))
  workstationData.value = (wsRes.records || []).map(r => ({ name: r.name, line: r.line, process: r.process || '' }))
})

onRefresh()
</script>

<style scoped lang="less">
.guide-section {
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 8px;
}
.guide-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}
.guide-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  padding: 10px 12px;
  border-radius: 6px;
  transition: all 0.3s;
  &.active { background: #e6f7ff; }
  &.done { background: #f6ffed; }
  &.disabled { opacity: 0.5; }
  &:last-child { margin-bottom: 0; }
}
.step-badge {
  width: 24px; height: 24px; border-radius: 50%; background: #1890ff; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600;
  flex-shrink: 0; margin-top: 2px;
}
.guide-step.done .step-badge { background: #52c41a; }
.step-body { flex: 1; }
.step-label { font-size: 13px; font-weight: 500; color: #333; margin-bottom: 6px; }
.step-hint { font-weight: 400; color: #999; font-size: 12px; }
</style>
