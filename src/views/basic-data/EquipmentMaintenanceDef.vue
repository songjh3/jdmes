<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="定义名称"><a-input v-model:value="query.defName" placeholder="请输入定义名称" allow-clear /></a-form-item>
      <a-form-item label="设备分类"><a-select v-model:value="query.equipCategory" placeholder="全部" style="width:150px" :options="categoryFilterOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增定义</a-button>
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

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑定义' : '新增定义'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="定义编号"><a-input v-model:value="formData.defNo" placeholder="请输入定义编号" /></a-form-item>
        <a-form-item label="定义名称"><a-input v-model:value="formData.defName" placeholder="请输入定义名称" /></a-form-item>
        <a-form-item label="设备分类" :rules="[{ required: true }]"><a-select v-model:value="formData.equipCategory" placeholder="请选择设备分类" :options="categoryFormOptions" @change="onCategoryChange" /></a-form-item>
        <a-form-item label="保养类型"><a-select v-model:value="formData.maintenanceType" :options="typeOptions" placeholder="请选择" /></a-form-item>
        <a-form-item label="保养内容"><a-textarea v-model:value="formData.maintenanceContent" :rows="2" placeholder="请输入保养内容" /></a-form-item>
        <a-form-item label="保养周期(天)"><a-input-number v-model:value="formData.maintenanceCycle" style="width: 100%" placeholder="请输入保养周期" /></a-form-item>
        <a-form-item label="提醒提前(天)"><a-input-number v-model:value="formData.remindBefore" style="width: 100%" placeholder="请输入提醒提前天数" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getEquipmentMaintenanceDefList, createEquipmentMaintenanceDef, updateEquipmentMaintenanceDef, deleteEquipmentMaintenanceDef, getEquipmentCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ defName: '', equipCategory: '' })
const statusOptions = STATUS_OPTIONS
const categoryFilterOptions = ref([])
const categoryFormOptions = ref([])
const typeOptions = [
  { label: '日常保养', value: '日常保养' },
  { label: '一级保养', value: '一级保养' },
  { label: '二级保养', value: '二级保养' },
  { label: '大修', value: '大修' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ defNo: '', defName: '', equipCategory: '', categoryName: '', maintenanceType: '日常保养', maintenanceContent: '', maintenanceCycle: '', remindBefore: 0, status: '启用', remark: '' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentMaintenanceDefList)

const columns = [
  { title: '定义编号', dataIndex: 'defNo', width: 130 },
  { title: '定义名称', dataIndex: 'defName', width: 150 },
  { title: '设备分类', dataIndex: 'categoryName', width: 110 },
  { title: '保养类型', dataIndex: 'maintenanceType', width: 100 },
  { title: '保养内容', dataIndex: 'maintenanceContent', width: 200 },
  { title: '保养周期(天)', dataIndex: 'maintenanceCycle', width: 110 },
  { title: '提醒提前(天)', dataIndex: 'remindBefore', width: 110 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onCategoryChange(val) {
  const c = categoryFormOptions.value.find(o => o.value === val)
  formData.categoryName = c ? c.label : ''
}

function onAdd() { editId.value = null; Object.assign(formData, { defNo: `EMD${String(Date.now()).slice(-4)}`, defName: '', equipCategory: '', categoryName: '', maintenanceType: '日常保养', maintenanceContent: '', maintenanceCycle: '', remindBefore: 0, status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateEquipmentMaintenanceDef(editId.value, formData)
    else await createEquipmentMaintenanceDef(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteEquipmentMaintenanceDef(id); message.success('删除成功'); onRefresh() }

onMounted(async () => {
  const res = await getEquipmentCategoryList({ page: 1, pageSize: 999 })
  const cats = (res.records || []).map(r => ({ label: r.name, value: r.code }))
  categoryFilterOptions.value = [{ label: '全部', value: '' }, ...cats]
  categoryFormOptions.value = cats
})
onRefresh()
</script>