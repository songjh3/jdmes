<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具编号"><a-input v-model:value="query.code" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="模具名称"><a-input v-model:value="query.name" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增模具</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status==='使用中'?'blue':record.status==='维修中'?'orange':record.status==='已报废'?'default':'success'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'"><a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space></template>
        </template>
      </AppTable>
    </a-card>
    <FormModal :visible="showModal" title="模具管理" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="模具编号"><a-input v-model:value="formData.code" disabled /></a-form-item>
      <a-form-item label="模具名称" :rules="[{required:true}]"><a-input v-model:value="formData.name" /></a-form-item>
      <a-row :gutter="16"><a-col :span="12"><a-form-item label="模具类型"><a-select v-model:value="formData.type" :options="[{label:'冲压模',value:'冲压模'},{label:'注塑模',value:'注塑模'},{label:'焊接夹具',value:'焊接夹具'},{label:'检测治具',value:'检测治具'}]" /></a-form-item></a-col>
      <a-col :span="12"><a-form-item label="存放库位"><a-select v-model:value="formData.location" :options="locOptions" /></a-form-item></a-col></a-row>
      <a-form-item label="适用设备"><a-input v-model:value="formData.equipName" /></a-form-item>
      <a-row :gutter="16"><a-col :span="8"><a-form-item label="使用寿命(次)"><a-input-number v-model:value="formData.lifeLimit" style="width:100%" :min="0" /></a-form-item></a-col>
      <a-col :span="8"><a-form-item label="已使用次数"><a-input-number v-model:value="formData.usedCount" style="width:100%" :min="0" /></a-form-item></a-col>
      <a-col :span="8"><a-form-item label="维保周期(天)"><a-input-number v-model:value="formData.maintainCycle" style="width:100%" :min="0" /></a-form-item></a-col></a-row>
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
import { getToolingList, createTooling, updateTooling, deleteTooling } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'
const query = reactive({ code: '', name: '' })
const statusOptions = STATUS_OPTIONS
const locOptions = ref([{label:'模具库位A',value:'模具库位A'},{label:'模具库位B',value:'模具库位B'},{label:'模具库位C',value:'模具库位C'},{label:'线边存放区',value:'线边存放区'}])
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getToolingList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({ onSubmit: async (data) => { if (editId.value) await updateTooling(editId.value, data); else await createTooling(data); onRefresh() } })
const editId = ref(null)
const columns = [
  { title: '模具编号', dataIndex: 'code', width: 120 }, { title: '模具名称', dataIndex: 'name', width: 160 },
  { title: '类型', dataIndex: 'type', width: 80 }, { title: '分类', dataIndex: 'categoryName', width: 90 }, { title: '存放库位', dataIndex: 'location', width: 110 },
  { title: '适用设备', dataIndex: 'equipName', width: 130 }, { title: '使用寿命', dataIndex: 'lifeLimit', width: 90 },
  { title: '已用次数', dataIndex: 'usedCount', width: 90 }, { title: '剩余寿命', dataIndex: 'remainLife', width: 90 },
  { title: '状态', dataIndex: 'status', width: 80 }, { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function genCode() { const maxId = tableData.value.reduce((m, r) => Math.max(m, r.id || 0), 0); return `MOLD${String(maxId + 1).padStart(4, '0')}` }
function onAdd() { editId.value = null; formData.code = genCode(); formData.usedCount = 0; formData.maintainCycle = 90; formData.location = '模具库位A'; open() }
function onEdit(record) { editId.value = record.id; open(record) }
async function onDelete(id) { await deleteTooling(id); message.success('删除成功'); onRefresh() }
function closeModal() { close() }
onRefresh()
</script>