<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="检验单号"><a-input v-model:value="query.checkNo" placeholder="请输入检验单号" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="工单号"><a-input v-model:value="query.workOrder" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="检验类型"><a-select v-model:value="query.checkType" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增检验单</a-button><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange" :scroll="{ x: 1600 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'checkStatus'"><StatusTag :status="record.checkStatus" /></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onFillReport(record)">填写报告</a-button><a-button type="link" size="small" @click="onViewReport(record)">查看报告</a-button></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showAdd" title="新增过程检验" @ok="onAddSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="检验单号"><a-input placeholder="自动生成" disabled /></a-form-item>
        <a-form-item label="检验类型"><a-select v-model:value="formData.checkType" :options="typeOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
        <a-form-item label="工单号"><a-input v-model:value="formData.workOrder" placeholder="请输入工单号" /></a-form-item>
        <a-form-item label="物料编码"><a-input v-model:value="formData.materialNo" placeholder="请输入物料编码" /></a-form-item>
        <a-form-item label="物料名称"><a-input v-model:value="formData.materialName" placeholder="请输入物料名称" /></a-form-item>
        <a-form-item label="规格型号"><a-input v-model:value="formData.spec" placeholder="请输入规格型号" /></a-form-item>
        <a-form-item label="数量"><a-input-number v-model:value="formData.qty" style="width: 100%" placeholder="请输入数量" /></a-form-item>
        <a-form-item label="工序名称"><a-input v-model:value="formData.process" placeholder="请输入工序名称" /></a-form-item>
      </a-form>
    </a-modal>

    <!-- 填写报告弹窗 -->
    <QualityReportModal
      :open="showReport"
      mode="fill"
      title="填写检验报告"
      :bill-no="currentReportNo"
      :info="fillInfo"
      :items="reportItems"
      @ok="onSaveReport"
      @cancel="showReport = false"
    />

    <!-- 查看报告弹窗 -->
    <QualityReportModal
      :open="showViewReport"
      mode="view"
      title="查看检验报告"
      :bill-no="viewItem?.checkNo || ''"
      :info="viewInfo"
      :items="viewItems"
      @cancel="showViewReport = false"
    />
  </div>
</template>
<script setup >
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import QualityReportModal from '@/components/QualityReportModal.vue'
import { useTableData } from '@/composables/useTableData'
import { getProcessInspectionList, createProcessInspection, saveInspectionReport } from '@/api/modules/quality'
import { INSPECTION_TYPE_OPTIONS } from '@/utils/constants'
const query = reactive({ checkNo: '', materialName: '', workOrder: '', checkType: '' })
const typeOptions = INSPECTION_TYPE_OPTIONS
const showAdd = ref(false); const showReport = ref(false); const showViewReport = ref(false)
const submitting = ref(false); const formData = reactive({})
const currentReportId = ref(null); const currentReportNo = ref(''); const currentRecord = ref(null)
const viewItem = ref(null); const viewItems = ref([])

const reportItems = ref([
  { project: '外箱包装(间隙)', type: '定量', standard: '封箱密封间隙...', lowerLimit: '≥0', upperLimit: '≤10', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '上盖平面度', type: '定量', standard: '上盖无明显扭...', lowerLimit: '≥0', upperLimit: '≤1.27', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '炉体平面度', type: '定量', standard: '炉体组件无明显...', lowerLimit: '≥0', upperLimit: '≤1.27', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '烤网', type: '定性', standard: '检查铸铁烤网...', lowerLimit: '', upperLimit: '', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '整机外观', type: '定性', standard: '参照Weber工...', lowerLimit: '', upperLimit: '', defectCount: 0, remark: '', samples: Array(8).fill('') },
])

const fillInfo = computed(() => {
  const r = currentRecord.value || {}
  return [
    { label: '工单号', value: r.workOrder || '-' },
    { label: '工序名称', value: r.process || '-' },
    { label: '物料名称', value: r.materialName || '-' },
    { label: '规格型号', value: r.spec || '-' },
    { label: '数量', value: r.qty ?? '-' },
    { label: '工厂', value: r.factory || '-' },
  ]
})
const viewInfo = computed(() => {
  const r = viewItem.value || {}
  return [
    { label: '工单号', value: r.workOrder || '-' },
    { label: '工序名称', value: r.process || '-' },
    { label: '物料名称', value: r.materialName || '-' },
    { label: '规格型号', value: r.spec || '-' },
    { label: '检验结果', value: r.result || '未检' },
    { label: '检验方式', value: r.method || '-' },
  ]
})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getProcessInspectionList)
const columns = [
  { title: '检验单号', dataIndex: 'checkNo', width: 140 },
  { title: '检验类型', dataIndex: 'checkType', width: 80 },
  { title: '检验状态', dataIndex: 'checkStatus', width: 80 }, { title: '工单号', dataIndex: 'workOrder', width: 140 },
  { title: '物料编码', dataIndex: 'materialNo', width: 140 }, { title: '物料名称', dataIndex: 'materialName', width: 130 },
  { title: '规格型号', dataIndex: 'spec', width: 160 }, { title: '数量', dataIndex: 'qty', width: 70 },
  { title: '工序名称', dataIndex: 'process', width: 120 }, { title: '检验结果', dataIndex: 'result', width: 80 },
  { title: '检验方式', dataIndex: 'method', width: 80 }, { title: '工厂名称', dataIndex: 'factory', width: 120 },
  { title: '操作', dataIndex: 'action', width: 150, fixed: 'left' },
]
function parseSpecNum(raw) {
  if (!raw || raw.trim() === '' || raw.trim() === '-') return null
  const n = parseFloat(raw.replace(/[≥≤<>]/g, '').trim())
  return isNaN(n) ? null : n
}
function isOos(value, specMin, specMax) {
  if (!value || value.trim() === '') return false
  const num = parseFloat(value)
  if (isNaN(num)) return false
  const min = parseSpecNum(specMin); const max = parseSpecNum(specMax)
  if (min !== null && num < min) return true
  if (max !== null && num > max) return true
  return false
}
function autoJudge() {
  const hasNG = reportItems.value.some(item => {
    if (item.type === '定性') return item.samples.some((s) => s === 'NG')
    return item.samples.some((s) => isOos(s, item.lowerLimit, item.upperLimit))
  })
  return hasNG ? '不合格' : '合格'
}

function onAdd() { showAdd.value = true }
function onFillReport(record) { currentReportId.value = record.id; currentReportNo.value = record.checkNo; currentRecord.value = record; showReport.value = true }
function onViewReport(record) { viewItem.value = record; viewItems.value = reportItems.value.map(i => ({ ...i, samples: [...i.samples] })); showViewReport.value = true }
async function onAddSubmit() {
  submitting.value = true
  try { await createProcessInspection(formData); message.success('创建成功'); showAdd.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
async function onSaveReport() {
  if (currentReportId.value) await saveInspectionReport(currentReportId.value, { items: reportItems.value, result: autoJudge() })
  message.success('保存成功，结果: ' + autoJudge())
  showReport.value = false; onRefresh()
}
onRefresh()
</script>
