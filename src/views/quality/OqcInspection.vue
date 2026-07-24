<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="检验单号"><a-input v-model:value="query.checkNo" placeholder="请输入检验单号" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="检验结果"><a-select v-model:value="query.result" placeholder="全部" style="width: 120px" :options="resultOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增检验单</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'checkResult'">
            <StatusTag :status="record.checkResult" />
          </template>
          <template v-if="column.dataIndex === 'status'">
            <StatusTag :status="record.status" />
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-button type="link" size="small" @click="onViewReport(record)">填写/查看</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showAdd" title="新增OQC检验" @ok="onAddSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="检验单号"><a-input placeholder="自动生成" disabled /></a-form-item>
        <a-form-item label="工单号"><a-input v-model:value="formData.workOrder" placeholder="请输入工单号" /></a-form-item>
        <a-form-item label="物料编码"><a-input v-model:value="formData.materialNo" placeholder="请输入物料编码" /></a-form-item>
        <a-form-item label="物料名称"><a-input v-model:value="formData.materialName" placeholder="请输入物料名称" /></a-form-item>
        <a-form-item label="规格型号"><a-input v-model:value="formData.spec" placeholder="请输入规格型号" /></a-form-item>
        <a-form-item label="数量"><a-input-number v-model:value="formData.qty" style="width: 100%" placeholder="请输入数量" /></a-form-item>
      </a-form>
    </a-modal>

    <!-- 检验报告弹窗 -->
    <a-modal v-model:open="reportVisible" title="OQC检验报告" @ok="onReportSubmit" :confirm-loading="reportSubmitting">
      <a-form layout="vertical">
        <a-form-item label="检验单号"><a-input :value="reportData.checkNo" disabled /></a-form-item>
        <a-form-item label="物料名称"><a-input :value="reportData.materialName" disabled /></a-form-item>
        <a-form-item label="物料编码"><a-input :value="reportData.materialNo" disabled /></a-form-item>
        <a-form-item label="规格型号"><a-input :value="reportData.spec" disabled /></a-form-item>
        <a-form-item label="数量"><a-input-number :value="reportData.qty" style="width: 100%" disabled /></a-form-item>
        <a-form-item label="检验结果"><a-select v-model:value="reportData.checkResult" :options="resultOptions" placeholder="请选择检验结果" /></a-form-item>
        <a-form-item label="检验人"><a-input v-model:value="reportData.checker" placeholder="请输入检验人" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getOqcInspectionList, createOqcInspection, saveOqcReport } from '@/api/modules/quality'
import { INSPECTION_RESULT_OPTIONS } from '@/utils/constants'

const query = reactive({ checkNo: '', materialName: '', result: '' })
const resultOptions = INSPECTION_RESULT_OPTIONS
const showAdd = ref(false)
const submitting = ref(false)
const formData = reactive<Object>({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getOqcInspectionList)

const columns = [
  { title: '检验单号', dataIndex: 'checkNo', width: 150 },
  { title: '工单号', dataIndex: 'workOrder', width: 150 },
  { title: '物料编码', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 150 },
  { title: '规格型号', dataIndex: 'spec', width: 180 },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '检验结果', dataIndex: 'checkResult', width: 100 },
  { title: '检验人', dataIndex: 'checker', width: 100 },
  { title: '检验时间', dataIndex: 'checkTime', width: 170 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '操作', dataIndex: 'action', width: 100, fixed: 'right' },
]

function onAdd() { showAdd.value = true }
async function onAddSubmit() {
  submitting.value = true
  try {
    await createOqcInspection(formData)
    message.success('创建成功')
    showAdd.value = false
    onRefresh()
  } catch {} finally {
    submitting.value = false
  }
}

function onViewReport(record) {
  reportData.value = { ...record }
  reportVisible.value = true
}

const reportVisible = ref(false)
const reportData = ref({})
const reportSubmitting = ref(false)
async function onReportSubmit() {
  reportSubmitting.value = true
  try {
    await saveOqcReport(reportData.value.id, { checkResult: reportData.value.checkResult, checker: reportData.value.checker, status: '已完成', checkTime: new Date().toISOString().replace('T', ' ').substring(0, 19) })
    message.success('报告保存成功')
    reportVisible.value = false
    onRefresh()
  } catch {} finally { reportSubmitting.value = false }
}

onRefresh()
</script>