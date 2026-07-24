<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料"><a-input v-model:value="query.material" placeholder="请输入物料" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <a-form-item label="创建人"><a-input v-model:value="query.creator" placeholder="请输入创建人" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增计划</a-button>
        <a-button @click="onRefresh">导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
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

    <FormModal :visible="showModal" title="前工序计划" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="物料号" name="materialNo" :rules="[{ required: true, message: '请输入物料号' }]">
        <a-input v-model:value="formData.materialNo" placeholder="请输入物料号" />
      </a-form-item>
      <a-form-item label="物料名称" name="materialName" :rules="[{ required: true, message: '请输入物料名称' }]">
        <a-input v-model:value="formData.materialName" placeholder="请输入物料名称" />
      </a-form-item>
      <a-form-item label="型号"><a-input v-model:value="formData.model" placeholder="请输入型号" /></a-form-item>
      <a-form-item label="规格"><a-input v-model:value="formData.spec" placeholder="请输入规格" /></a-form-item>
      <a-form-item label="计划产量" name="planQty" :rules="[{ required: true, message: '请输入计划产量' }]">
        <a-input-number v-model:value="formData.planQty" style="width: 100%" placeholder="请输入计划产量" />
      </a-form-item>
      <a-form-item label="车间" name="workshop" :rules="[{ required: true, message: '请选择车间' }]">
        <a-select v-model:value="formData.workshop" placeholder="请选择车间" :options="wsOptions" @change="onWorkshopChange" />
      </a-form-item>
      <a-form-item label="工段" name="section" :rules="[{ required: true, message: '请选择工段' }]">
        <a-select v-model:value="formData.section" placeholder="请选择工段" :options="secOptions" :disabled="!formData.workshop" />
      </a-form-item>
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
import { getPreProcessPlanList, getPreProcessWorkshopList, getPreProcessSectionList, createPreProcessPlan, updatePreProcessPlan, deletePreProcessPlan } from '@/api/modules/production'
import { PLAN_STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ material: '', status: '', creator: '' })
const statusOptions = PLAN_STATUS_OPTIONS
const wsOptions = ref([])
const secOptions = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getPreProcessPlanList)

const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({
  onSubmit: async (data) => {
    if (editId.value) {
      await updatePreProcessPlan(editId.value, data)
    } else {
      await createPreProcessPlan(data)
    }
    onRefresh()
  },
})

const editId = ref(null)

const columns = [
  { title: '计划编号', dataIndex: 'planNo', width: 150 },
  { title: '物料号', dataIndex: 'materialNo', width: 130 },
  { title: '物料名称', dataIndex: 'materialName', width: 150 },
  { title: '型号', dataIndex: 'model', width: 130 },
  { title: '物料规格', dataIndex: 'spec', width: 180 },
  { title: '计划产量', dataIndex: 'planQty', width: 100 },
  { title: '未排产数量', dataIndex: 'remainQty', width: 110 },
  { title: '车间', dataIndex: 'workshop', width: 100 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() {
  editId.value = null
  loadWsOptions()
  open()
}

function onEdit(record) {
  editId.value = record.id
  loadWsOptions()
  if (record.workshop) onWorkshopChange(record.workshop)
  open(record)
}

async function onDelete(id) {
  try {
    await deletePreProcessPlan(id)
    message.success('删除成功')
    onRefresh()
  } catch {}
}

async function loadWsOptions() {
  try { const res = await getPreProcessWorkshopList({ page: 1, pageSize: 999 }); wsOptions.value = (res.records || []).map((r) => ({ label: r.name, value: r.name })) } catch { wsOptions.value = [] }
}
async function onWorkshopChange(val) {
  formData.section = ''; secOptions.value = []
  if (!val) return
  try { const res = await getPreProcessSectionList({ page: 1, pageSize: 999 }); secOptions.value = (res.records || []).filter((r) => r.workshop === val).map((r) => ({ label: r.name, value: r.name })) } catch { secOptions.value = [] }
}

function closeModal() {
  close()
}

// 初始加载
onRefresh()
</script>