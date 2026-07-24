<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="库位编码"><a-input v-model:value="query.code" placeholder="请输入库位编码" allow-clear /></a-form-item>
      <a-form-item label="库位类型"><a-select v-model:value="query.type" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增库位</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'type'"><a-tag :color="record.type === '半成品库位' ? 'blue' : record.type === '原材料库位' ? 'green' : 'orange'">{{ record.type }}</a-tag></template>
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <FormModal :visible="showModal" title="库位管理" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="库位编码"><a-input v-model:value="formData.code" disabled /></a-form-item>
      <a-form-item label="库位名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" /></a-form-item>
      <a-form-item label="库位类型"><a-select v-model:value="formData.type" :options="typeOptions.filter(o=>o.value)" /></a-form-item>
      <a-form-item label="所属仓库"><a-select v-model:value="formData.warehouse" :options="whOptions.filter(o=>o.value)" /></a-form-item>
      <a-form-item label="容量"><a-input-number v-model:value="formData.capacity" style="width:100%" :min="0" /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o=>o.value)" /></a-form-item>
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
import { getLocationList, createLocation, updateLocation, deleteLocation } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'
const query = reactive({ code: '', type: '' })
const statusOptions = STATUS_OPTIONS
const typeOptions = [
  { label: '全部', value: '' }, { label: '半成品库位', value: '半成品库位' },
  { label: '原材料库位', value: '原材料库位' }, { label: '辅料库位', value: '辅料库位' },
  { label: '成品库位', value: '成品库位' },
]
const whOptions = [
  { label: '全部', value: '' }, { label: '半成品仓', value: '半成品仓' },
  { label: '原材料仓', value: '原材料仓' }, { label: '辅料仓', value: '辅料仓' },
  { label: '成品仓', value: '成品仓' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getLocationList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({ onSubmit: async (data) => { if (editId.value) await updateLocation(editId.value, data); else await createLocation(data); onRefresh() } })
const editId = ref(null)
const columns = [
  { title: '库位编码', dataIndex: 'code', width: 120 }, { title: '库位名称', dataIndex: 'name', width: 150 },
  { title: '库位类型', dataIndex: 'type', width: 110 }, { title: '所属仓库', dataIndex: 'warehouse', width: 100 },
  { title: '容量', dataIndex: 'capacity', width: 80 }, { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function genCode() { const maxId = tableData.value.reduce((m, r) => Math.max(m, r.id || 0), 0); return `L${String(maxId + 1).padStart(5, '0')}` }
function onAdd() { editId.value = null; formData.code = genCode(); open() }
function onEdit(record) { editId.value = record.id; open(record) }
async function onDelete(id) { await deleteLocation(id); message.success('删除成功'); onRefresh() }
function closeModal() { close() }
onRefresh()
</script>