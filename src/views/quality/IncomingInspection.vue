<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="检验单号"><a-input v-model:value="query.checkNo" placeholder="请输入检验单号" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="供应商"><a-input v-model:value="query.supplier" placeholder="请输入供应商" allow-clear /></a-form-item>
      <a-form-item label="检验结果"><a-select v-model:value="query.result" placeholder="全部" style="width: 120px" :options="resultOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增检验单</a-button><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'checkResult'"><StatusTag :status="record.checkResult" /></template>
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'"><a-space><a-button type="link" size="small" @click="onFillReport(record)">填写报告</a-button><a-button type="link" size="small" @click="onViewReport(record)">查看报告</a-button></a-space></template>
        </template>
      </AppTable>
    </a-card>
    <a-modal v-model:open="showAdd" title="新增来料检验" @ok="onAddSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="检验单号"><a-input placeholder="自动生成" disabled /></a-form-item>
        <a-form-item label="供应商" :rules="[{ required: true }]"><a-input v-model:value="formData.supplier" placeholder="请输入供应商" /></a-form-item>
        <a-form-item label="物料编码"><a-input v-model:value="formData.materialNo" placeholder="请输入物料编码" /></a-form-item>
        <a-form-item label="物料名称"><a-input v-model:value="formData.materialName" placeholder="请输入物料名称" /></a-form-item>
        <a-form-item label="规格型号"><a-input v-model:value="formData.spec" placeholder="请输入规格型号" /></a-form-item>
        <a-form-item label="数量"><a-input-number v-model:value="formData.qty" style="width: 100%" placeholder="请输入数量" /></a-form-item>
        <a-form-item label="检验类型"><a-select v-model:value="formData.checkType" :options="typeOptions" placeholder="请选择" /></a-form-item>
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
import { getIncomingInspectionList, createIncomingInspection, saveInspectionReport } from '@/api/modules/quality'
import { INSPECTION_RESULT_OPTIONS } from '@/utils/constants'
const query = reactive({ checkNo: '', materialName: '', supplier: '', result: '' })
const resultOptions = INSPECTION_RESULT_OPTIONS
const typeOptions = [{ label: '全检', value: '全检' }, { label: '抽检', value: '抽检' }]
const showAdd = ref(false); const submitting = ref(false); const formData = reactive({})
const showReport = ref(false); const showViewReport = ref(false)
const currentReportId = ref(null); const currentReportNo = ref(''); const currentRecord = ref(null)
const viewItem = ref(null); const viewItems = ref([])
const reportItems = ref([
  { project: '外观检查', type: '定性', standard: '表面无划伤、无变形、无锈蚀', lowerLimit: '', upperLimit: '', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '尺寸测量', type: '定量', standard: '按图纸要求', lowerLimit: '≥-0.5', upperLimit: '≤+0.5', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '材质确认', type: '定性', standard: '材质报告与采购要求一致', lowerLimit: '', upperLimit: '', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '包装检查', type: '定性', standard: '包装完好、标识清晰、数量准确', lowerLimit: '', upperLimit: '', defectCount: 0, remark: '', samples: Array(8).fill('') },
  { project: '性能测试', type: '定量', standard: '功能测试通过', lowerLimit: '≥0', upperLimit: '≤100', defectCount: 0, remark: '', samples: Array(8).fill('') },
])

const fillInfo = computed(() => {
  const r = currentRecord.value || {}
  return [
    { label: '供应商', value: r.supplier || '-' },
    { label: '采购单号', value: r.purchaseOrderNo || '-' },
    { label: '物料名称', value: r.materialName || '-' },
    { label: '规格型号', value: r.spec || '-' },
    { label: '数量', value: r.qty ?? '-' },
    { label: '检验人', value: r.checker || '-' },
  ]
})
const viewInfo = computed(() => {
  const r = viewItem.value || {}
  return [
    { label: '供应商', value: r.supplier || '-' },
    { label: '采购单号', value: r.purchaseOrderNo || '-' },
    { label: '物料名称', value: r.materialName || '-' },
    { label: '规格型号', value: r.spec || '-' },
    { label: '检验结果', value: r.checkResult || '未检' },
    { label: '检验人', value: r.checker || '-' },
  ]
})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getIncomingInspectionList)
const columns = [
  { title: '检验单号', dataIndex: 'checkNo', width: 105 }, { title: '采购单号', dataIndex: 'purchaseOrderNo', width: 105 },
  { title: '供应商', dataIndex: 'supplier', width: 200 },
  { title: '物料编码', dataIndex: 'materialNo', width: 150 }, { title: '物料名称', dataIndex: 'materialName', width: 150 },
  { title: '规格型号', dataIndex: 'spec', width: 180 }, { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '检验类型', dataIndex: 'checkType', width: 100 }, { title: '检验结果', dataIndex: 'checkResult', width: 100 },
  { title: '检验人', dataIndex: 'checker', width: 100 }, { title: '检验时间', dataIndex: 'checkTime', width: 170 },
  { title: '状态', dataIndex: 'status', width: 100 }, { title: '操作', dataIndex: 'action', width: 150, fixed: 'right' },
]
function onAdd() { showAdd.value = true }
function onFillReport(record) { currentReportId.value = record.id; currentReportNo.value = record.checkNo; currentRecord.value = record; showReport.value = true }
function onViewReport(record) { viewItem.value = record; viewItems.value = reportItems.value.map(i => ({ ...i, samples: [...i.samples] })); showViewReport.value = true }
async function onAddSubmit() {
  submitting.value = true
  try { await createIncomingInspection(formData); message.success('创建成功'); showAdd.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
async function onSaveReport() {
  if (currentReportId.value) await saveInspectionReport(currentReportId.value, { items: reportItems.value })
  message.success('保存成功'); showReport.value = false; onRefresh()
}
onRefresh()
</script>
