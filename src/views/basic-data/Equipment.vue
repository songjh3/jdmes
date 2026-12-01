<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="设备编码"><a-input v-model:value="query.code" placeholder="请输入设备编码" allow-clear /></a-form-item>
      <a-form-item label="设备名称"><a-input v-model:value="query.name" placeholder="请输入设备名称" allow-clear /></a-form-item>
      <a-form-item label="设备类型"><a-select v-model:value="query.type" placeholder="全部" style="width:140px" :options="[{label:'全部',value:''},...categoryOptions]" allow-clear show-search /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增设备</a-button>
        <a-button>导出Excel</a-button>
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

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑设备' : '新增设备'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="设备编码" :rules="[{ required: true }]"><a-input v-model:value="formData.code" placeholder="请输入设备编码" /></a-form-item>
        <a-form-item label="设备名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="请输入设备名称" /></a-form-item>
        <a-form-item label="设备型号"><a-input v-model:value="formData.model" placeholder="请输入设备型号" /></a-form-item>
        <a-form-item label="设备类型" :rules="[{ required: true }]"><a-select v-model:value="formData.type" placeholder="请选择设备类型" :options="categoryOptions" show-search /></a-form-item>
        <a-form-item label="所属车间"><a-input v-model:value="formData.workshop" placeholder="请输入所属车间" /></a-form-item>
        <a-form-item label="生产厂家"><a-input v-model:value="formData.manufacturer" placeholder="请输入生产厂家" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入备注" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getBasicEquipmentList, createBasicEquipment, updateBasicEquipment, deleteBasicEquipment } from '@/api/modules/basic-data'
import { getEquipmentCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ code: '', name: '', type: '', status: '' })
const statusOptions = STATUS_OPTIONS
const categoryOptions = ref([])
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getBasicEquipmentList)

const columns = [
  { title: '设备编码', dataIndex: 'code', width: 120 },
  { title: '设备名称', dataIndex: 'name', width: 150 },
  { title: '设备型号', dataIndex: 'model', width: 130 },
  { title: '设备类型', dataIndex: 'type', width: 100 },
  { title: '所属车间', dataIndex: 'workshop', width: 120 },
  { title: '生产厂家', dataIndex: 'manufacturer', width: 150 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateBasicEquipment(editId.value, formData)
    else await createBasicEquipment(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteBasicEquipment(id); message.success('删除成功'); onRefresh() }

onMounted(async () => {
  const res = await getEquipmentCategoryList({ page: 1, pageSize: 999 })
  categoryOptions.value = (res.records || []).filter(r => r.status === '启用').map(r => ({ label: r.name, value: r.name }))
})

onRefresh()
</script>
