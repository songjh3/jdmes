<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="配置名称"><a-input v-model:value="query.configName" placeholder="请输入配置名称" allow-clear /></a-form-item>
      <a-form-item label="设备分类"><a-select v-model:value="query.equipCategory" placeholder="全部" style="width:150px" :options="categoryFilterOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增配置</a-button>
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

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑配置' : '新增配置'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="配置编号"><a-input v-model:value="formData.configNo" placeholder="请输入配置编号" /></a-form-item>
        <a-form-item label="配置名称"><a-input v-model:value="formData.configName" placeholder="请输入配置名称" /></a-form-item>
        <a-form-item label="设备分类" :rules="[{ required: true }]"><a-select v-model:value="formData.equipCategory" placeholder="请选择设备分类" :options="categoryFormOptions" @change="onCategoryChange" /></a-form-item>
        <a-form-item label="巡检类型"><a-select v-model:value="formData.patrolType" :options="[{label:'日常巡检',value:'日常巡检'},{label:'专项巡检',value:'专项巡检'}]" placeholder="请选择" /></a-form-item>
        <a-form-item label="巡检内容"><a-textarea v-model:value="formData.patrolContent" :rows="2" placeholder="请输入巡检内容" /></a-form-item>
        <a-form-item label="巡检周期(天)"><a-input-number v-model:value="formData.patrolCycle" style="width: 100%" placeholder="请输入巡检周期" /></a-form-item>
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
import { getEquipmentPatrolConfigList, createEquipmentPatrolConfig, updateEquipmentPatrolConfig, deleteEquipmentPatrolConfig, getEquipmentCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ configName: '', equipCategory: '' })
const statusOptions = STATUS_OPTIONS
const categoryFilterOptions = ref([])
const categoryFormOptions = ref([])
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ configNo: '', configName: '', equipCategory: '', categoryName: '', patrolType: '日常巡检', patrolContent: '', patrolCycle: '', status: '启用', remark: '' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentPatrolConfigList)

const columns = [
  { title: '配置编号', dataIndex: 'configNo', width: 130 },
  { title: '配置名称', dataIndex: 'configName', width: 150 },
  { title: '设备分类', dataIndex: 'categoryName', width: 110 },
  { title: '巡检类型', dataIndex: 'patrolType', width: 100 },
  { title: '巡检内容', dataIndex: 'patrolContent', width: 200 },
  { title: '巡检周期(天)', dataIndex: 'patrolCycle', width: 110 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onCategoryChange(val) {
  const c = categoryFormOptions.value.find(o => o.value === val)
  formData.categoryName = c ? c.label : ''
}

function onAdd() { editId.value = null; Object.assign(formData, { configNo: '', configName: '', equipCategory: '', categoryName: '', patrolType: '日常巡检', patrolContent: '', patrolCycle: '', status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateEquipmentPatrolConfig(editId.value, formData)
    else await createEquipmentPatrolConfig(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteEquipmentPatrolConfig(id); message.success('删除成功'); onRefresh() }

onMounted(async () => {
  const res = await getEquipmentCategoryList({ page: 1, pageSize: 999 })
  const cats = (res.records || []).map(r => ({ label: r.name, value: r.code }))
  categoryFilterOptions.value = [{ label: '全部', value: '' }, ...cats]
  categoryFormOptions.value = cats
})
onRefresh()
</script>