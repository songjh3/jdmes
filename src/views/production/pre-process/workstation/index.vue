<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="工位名称"><a-input v-model:value="query.name" placeholder="请输入工位名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增工位</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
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

    <FormModal :visible="showModal" title="前工序工位" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="工位编号" name="code"><a-input v-model:value="formData.code" disabled /></a-form-item>
      <a-form-item label="工位名称" name="name" :rules="[{ required: true, message: '请输入工位名称' }]"><a-input v-model:value="formData.name" placeholder="请输入工位名称" /></a-form-item>
      <a-form-item label="所属产线"><a-input v-model:value="formData.line" placeholder="如 冲压线1" /></a-form-item>
      <a-form-item label="所属工段"><a-input v-model:value="formData.section" placeholder="如 冲压工段" /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
      <a-form-item label="备注"><a-input v-model:value="formData.remark" /></a-form-item>
    </FormModal>
  </div>
</template>

<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import FormModal from '@/components/FormModal.vue'
import { useTableData } from '@/composables/useTableData'
import { useFormModal } from '@/composables/useFormModal'
import { getPreProcessWorkstationList, createPreProcessWorkstation, updatePreProcessWorkstation, deletePreProcessWorkstation } from '@/api/modules/production'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ name: '', status: '' })
const statusOptions = STATUS_OPTIONS

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getPreProcessWorkstationList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({
  onSubmit: async (data) => {
    if (editId.value) await updatePreProcessWorkstation(editId.value, data)
    else await createPreProcessWorkstation(data)
    onRefresh()
  },
})
const editId = ref(null)

const columns = [
  { title: '工位编号', dataIndex: 'code', width: 120 },
  { title: '工位名称', dataIndex: 'name', width: 150 },
  { title: '所属产线', dataIndex: 'line', width: 120 },
  { title: '所属工段', dataIndex: 'section', width: 110 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function genWorkstationCode() {
  const maxId = tableData.value.reduce((max, r) => Math.max(max, r.id || 0), 0)
  return `PPWS${String(maxId + 1).padStart(3, '0')}`
}

function onAdd() {
  editId.value = null
  formData.code = genWorkstationCode()
  open()
}
function onEdit(record) {
  editId.value = record.id
  open(record)
}
async function onDelete(id) {
  await deletePreProcessWorkstation(id)
  message.success('删除成功')
  onRefresh()
}
function closeModal() { close() }

onRefresh()
</script>
