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

    <!-- OQC 检验报告弹窗 -->
    <a-modal
      v-model:open="reportVisible"
      :width="640"
      :footer="null"
      :body-style="{ padding: 0 }"
      @cancel="reportVisible = false"
    >
      <template #title>
        <div class="oqc-header">
          <span class="oqc-title">OQC 检验报告</span>
          <span class="oqc-bill">{{ reportData.checkNo }}</span>
        </div>
      </template>

      <div class="oqc-section-title">单据信息</div>
      <div class="oqc-info">
        <span class="oqc-info-item"><span class="oqc-info-label">工单号</span><span class="oqc-info-value">{{ reportData.workOrder || '-' }}</span></span>
        <span class="oqc-info-item"><span class="oqc-info-label">物料编码</span><span class="oqc-info-value">{{ reportData.materialNo || '-' }}</span></span>
        <span class="oqc-info-item"><span class="oqc-info-label">物料名称</span><span class="oqc-info-value">{{ reportData.materialName || '-' }}</span></span>
        <span class="oqc-info-item"><span class="oqc-info-label">规格型号</span><span class="oqc-info-value">{{ reportData.spec || '-' }}</span></span>
        <span class="oqc-info-item"><span class="oqc-info-label">数量</span><span class="oqc-info-value">{{ reportData.qty ?? '-' }}</span></span>
        <span class="oqc-info-item"><span class="oqc-info-label">检验时间</span><span class="oqc-info-value">{{ reportData.checkTime || '-' }}</span></span>
      </div>

      <div class="oqc-section-title">检验结论</div>
      <div class="oqc-form">
        <a-form layout="vertical">
          <a-form-item label="检验结果"><a-select v-model:value="reportData.checkResult" :options="resultOptions" placeholder="请选择检验结果" /></a-form-item>
          <a-form-item label="检验人"><a-input v-model:value="reportData.checker" placeholder="请输入检验人" /></a-form-item>
        </a-form>
      </div>

      <div class="oqc-footer">
        <a-button @click="reportVisible = false">取消</a-button>
        <a-button type="primary" :loading="reportSubmitting" @click="onReportSubmit">保存报告</a-button>
      </div>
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
const formData = reactive({})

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

<style scoped>
.oqc-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-right: 8px; }
.oqc-title { font-size: 16px; font-weight: 600; color: #1f2937; }
.oqc-bill { font-size: 13px; color: #8c8c8c; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }

.oqc-section-title { padding: 12px 20px 0; font-size: 13px; font-weight: 600; color: #1f2937; }
.oqc-section-title::before { content: ''; display: inline-block; width: 3px; height: 12px; background: #1890ff; border-radius: 2px; margin-right: 8px; vertical-align: -1px; }

.oqc-info { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 22px; margin: 10px 20px 4px; padding: 14px 16px; background: #fafafa; border-radius: 6px; }
.oqc-info-item { display: flex; flex-direction: column; gap: 2px; white-space: nowrap; }
.oqc-info-label { font-size: 11px; color: #8c8c8c; }
.oqc-info-value { font-size: 13px; color: #1f2937; font-weight: 500; }

.oqc-form { padding: 8px 20px 4px; }

.oqc-footer { display: flex; justify-content: flex-end; gap: 10px; padding: 12px 20px; border-top: 1px solid #f0f0f0; margin-top: 8px; }
</style>
