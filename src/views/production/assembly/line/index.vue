<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="产线名称"><a-input v-model:value="query.name" placeholder="请输入产线名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增产线</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="filteredTableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <StatusTag :status="record.status" />
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
              <a-popconfirm title="确认删除?" @confirm="onDelete(record.id)">
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <FormModal :visible="showModal" title="总装产线" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="产线编号" name="code">
        <a-input v-model:value="formData.code" disabled />
      </a-form-item>
      <a-form-item label="产线名称" name="name" :rules="[{ required: true, message: '请输入产线名称' }]">
        <a-input v-model:value="formData.name" placeholder="请输入产线名称" />
      </a-form-item>
      <a-form-item label="所属车间" name="workshop" :rules="[{ required: true, message: '请选择所属车间' }]">
        <a-select v-model:value="formData.workshop" placeholder="请选择所属车间" :options="workshopOptions" />
      </a-form-item>
      <a-form-item label="产线类型"><a-input v-model:value="formData.type" placeholder="请输入产线类型" /></a-form-item>
      <a-form-item label="负责人"><a-input v-model:value="formData.manager" placeholder="请输入负责人" /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
    </FormModal>
  </div>
</template>

<script setup >
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import FormModal from '@/components/FormModal.vue'
import { useTableData } from '@/composables/useTableData'
import { useFormModal } from '@/composables/useFormModal'
import { getAssemblyLineList, getAssemblyWorkshopList, getAssemblyWorkstationList, createAssemblyLine, updateAssemblyLine, deleteAssemblyLine } from '@/api/modules/production'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ name: '', status: '' })
const statusOptions = STATUS_OPTIONS
const workshopOptions = ref([])

const { tableData, loading, pagination, onSearch: _onSearch, onRefresh: _onRefresh, onPageChange } = useTableData(getAssemblyLineList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({
  onSubmit: async (data) => {
    if (editId.value) await updateAssemblyLine(editId.value, data)
    else await createAssemblyLine(data)
    onRefresh()
  },
})
const editId = ref(null)
const workstationLines = ref(new Set())

// 获取有工位的产线名单
async function loadWorkstationLines() {
  try {
    const res = await getAssemblyWorkstationList()
    const list = res.records || res.data || res || []
    workstationLines.value = new Set(list.map(w => w.line))
  } catch {
    workstationLines.value = new Set()
  }
}

// 重写 onRefresh：获取后过滤掉无工位的产线
async function onRefresh() {
  await loadWorkstationLines()
  _onRefresh()
}

// 重写 onSearch：获取后过滤掉无工位的产线
async function onSearch(params) {
  await loadWorkstationLines()
  _onSearch(params)
}

// 数据源：过滤掉没有工位的产线
const filteredTableData = computed(() => {
  return tableData.value.filter(r => workstationLines.value.has(r.name))
})

const columns = [
  { title: '产线编号', dataIndex: 'code', width: 120 },
  { title: '产线名称', dataIndex: 'name', width: 150 },
  { title: '所属车间', dataIndex: 'workshop', width: 130 },
  { title: '产线类型', dataIndex: 'type', width: 100 },
  { title: '负责人', dataIndex: 'manager', width: 100 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function genLineCode() {
  const maxId = tableData.value.reduce((max, r) => Math.max(max, r.id || 0), 0)
  return `ASL${String(maxId + 1).padStart(3, '0')}`
}

async function loadWorkshopOptions() {
  try {
    const res = await getAssemblyWorkshopList({ page: 1, pageSize: 999 })
    workshopOptions.value = (res.records || []).map((r) => ({ label: r.name, value: r.name }))
  } catch {
    workshopOptions.value = []
  }
}

async function onAdd() {
  await loadWorkshopOptions()
  editId.value = null
  formData.code = genLineCode()
  open()
}
async function onEdit(record) {
  await loadWorkshopOptions()
  editId.value = record.id
  open(record)
}
async function onDelete(id) {
  await deleteAssemblyLine(id)
  message.success('删除成功')
  onRefresh()
}
function closeModal() { close() }

onRefresh()
</script>