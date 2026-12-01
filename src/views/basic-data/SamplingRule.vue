<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="规则编号"><a-input v-model:value="query.ruleNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="规则名称"><a-input v-model:value="query.ruleName" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增抽样规则</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'qtyRange'"><span>{{ record.minQty }} ~ {{ record.maxQty }}</span></template>
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
              <a-popconfirm title="确认删除?" @confirm="onDelete(record.id)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑抽样规则' : '新增抽样规则'" @ok="onSubmit" :confirm-loading="submitting" width="500">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="规则编号"><a-input v-model:value="formData.ruleNo" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="规则名称" :rules="[{ required: true }]"><a-input v-model:value="formData.ruleName" placeholder="如 小批量抽检A" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="数量下限" :rules="[{ required: true }]"><a-input-number v-model:value="formData.minQty" :min="1" style="width:100%" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="数量上限" :rules="[{ required: true }]"><a-input-number v-model:value="formData.maxQty" :min="1" style="width:100%" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="抽样数量" :rules="[{ required: true }]"><a-input-number v-model:value="formData.sampleQty" :min="1" style="width:100%" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="AQL值"><a-input-number v-model:value="formData.aql" :min="0" :step="0.1" :precision="2" style="width:100%" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="备注信息" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getSamplingRuleList, createSamplingRule, updateSamplingRule, deleteSamplingRule } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ ruleNo: '', ruleName: '' })
const statusOptions = STATUS_OPTIONS
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getSamplingRuleList)
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ ruleNo: '', ruleName: '', minQty: 1, maxQty: 100, sampleQty: 5, aql: 1.0, status: '启用', remark: '' })
const columns = [
  { title: '规则编号', dataIndex: 'ruleNo', width: 100 },
  { title: '规则名称', dataIndex: 'ruleName', width: 140 },
  { title: '数量区间', dataIndex: 'qtyRange', width: 130 },
  { title: '抽样数量', dataIndex: 'sampleQty', width: 90, align: 'center' },
  { title: 'AQL', dataIndex: 'aql', width: 70, align: 'center' },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onAdd() { editId.value = null; Object.assign(formData, { ruleNo: `SR${String(Date.now()).slice(-4)}`, ruleName: '', minQty: 1, maxQty: 100, sampleQty: 5, aql: 1.0, status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.ruleName || !formData.minQty || !formData.maxQty || !formData.sampleQty) { message.warning('请填写必填项'); return }
  if (formData.minQty > formData.maxQty) { message.warning('数量下限不能大于上限'); return }
  submitting.value = true
  try { editId.value ? await updateSamplingRule(editId.value, formData) : await createSamplingRule(formData); message.success(editId.value ? '更新成功' : '创建成功'); showModal.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteSamplingRule(id); message.success('删除成功'); onRefresh() }
onRefresh()
</script>
