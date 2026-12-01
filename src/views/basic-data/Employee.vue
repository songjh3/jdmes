<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="工号"><a-input v-model:value="query.empNo" placeholder="请输入工号" allow-clear /></a-form-item>
      <a-form-item label="姓名"><a-input v-model:value="query.name" placeholder="请输入姓名" allow-clear /></a-form-item>
      <a-form-item label="班组"><a-input v-model:value="query.team" placeholder="请输入班组" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 110px" :options="statusFilterOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增员工</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'gender'"><span>{{ record.gender }}</span></template>
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '在职' ? 'green' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record.id)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑员工' : '新增员工'" @ok="onSubmit" :confirm-loading="submitting" :width="600">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="工号" :rules="[{ required: true }]"><a-input v-model:value="formData.empNo" placeholder="如 E008" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="姓名" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="请输入姓名" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="性别"><a-select v-model:value="formData.gender" :options="genderOptions" placeholder="请选择" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="岗位"><a-input v-model:value="formData.position" placeholder="如 冲压工/质检员" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="班组"><a-input v-model:value="formData.team" placeholder="如 冲压一组" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="车间/部门"><a-input v-model:value="formData.workshop" placeholder="如 钣金车间" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="联系电话"><a-input v-model:value="formData.phone" placeholder="请输入联系电话" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="入职日期"><a-input v-model:value="formData.entryDate" placeholder="如 2024-01-01" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusFilterOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getEmployeeList, createEmployee, updateEmployee, deleteEmployee } from '@/api/modules/basic-data'

const query = reactive({ empNo: '', name: '', team: '', status: '' })
const genderOptions = [{ label: '男', value: '男' }, { label: '女', value: '女' }]
const statusFilterOptions = [
  { label: '全部', value: '' }, { label: '在职', value: '在职' }, { label: '离职', value: '离职' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ empNo: '', name: '', gender: '男', position: '', team: '', workshop: '', phone: '', entryDate: '', status: '在职' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEmployeeList)

const columns = [
  { title: '工号', dataIndex: 'empNo', width: 90 },
  { title: '姓名', dataIndex: 'name', width: 90 },
  { title: '性别', dataIndex: 'gender', width: 60 },
  { title: '岗位', dataIndex: 'position', width: 100 },
  { title: '班组', dataIndex: 'team', width: 110 },
  { title: '车间/部门', dataIndex: 'workshop', width: 110 },
  { title: '联系电话', dataIndex: 'phone', width: 130 },
  { title: '入职日期', dataIndex: 'entryDate', width: 110 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() {
  editId.value = null
  Object.assign(formData, { empNo: '', name: '', gender: '男', position: '', team: '', workshop: '', phone: '', entryDate: '', status: '在职' })
  showModal.value = true
}

function onEdit(record) {
  editId.value = record.id
  Object.assign(formData, record)
  showModal.value = true
}

async function onSubmit() {
  if (!formData.empNo || !formData.name) { message.warning('请填写必填项'); return }
  submitting.value = true
  try {
    editId.value ? await updateEmployee(editId.value, formData) : await createEmployee(formData)
    message.success(editId.value ? '更新成功' : '创建成功')
    showModal.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onDelete(id) {
  await deleteEmployee(id)
  message.success('删除成功')
  onRefresh()
}

onRefresh()
</script>
