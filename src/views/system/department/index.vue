<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="部门名称"><a-input v-model:value="query.name" placeholder="请输入部门名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增部门</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <FormModal :visible="showModal" title="部门管理" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="部门编号"><a-input v-model:value="formData.code" disabled /></a-form-item>
      <a-form-item label="部门名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" /></a-form-item>
      <a-form-item label="负责人"><a-input v-model:value="formData.manager" /></a-form-item>
      <a-form-item label="联系电话"><a-input v-model:value="formData.phone" /></a-form-item>
      <a-form-item label="排序"><a-input-number v-model:value="formData.sort" style="width:100%" :min="0" /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" /></a-form-item>
    </FormModal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import FormModal from '@/components/FormModal.vue'
import { useTableData } from '@/composables/useTableData'
import { useFormModal } from '@/composables/useFormModal'
import { getDepartmentList, createDepartment, updateDepartment, deleteDepartment } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'
const query = reactive({ name: '', status: '' })
const statusOptions = STATUS_OPTIONS
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getDepartmentList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({ onSubmit: async (data) => { if (editId.value) await updateDepartment(editId.value, data); else await createDepartment(data); onRefresh() } })
const editId = ref(null)
const columns = [
  { title: '部门编号', dataIndex: 'code', width: 120 }, { title: '部门名称', dataIndex: 'name', width: 180 },
  { title: '负责人', dataIndex: 'manager', width: 100 }, { title: '联系电话', dataIndex: 'phone', width: 130 },
  { title: '排序', dataIndex: 'sort', width: 60 }, { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function genCode() { const maxId = tableData.value.reduce((m, r) => Math.max(m, r.id || 0), 0); return `DEPT${String(maxId + 1).padStart(3, '0')}` }
function onAdd() { editId.value = null; formData.code = genCode(); open() }
function onEdit(record) { editId.value = record.id; open(record) }
async function onDelete(id) { await deleteDepartment(id); message.success('删除成功'); onRefresh() }
function closeModal() { close() }
onRefresh()
</script>