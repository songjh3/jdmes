<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具分类"><a-select v-model:value="query.categoryNo" placeholder="全部" style="width:150px" :options="categoryFilterOptions" allow-clear /></a-form-item>
      <a-form-item label="定义名称"><a-input v-model:value="query.defName" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增保养定义</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'cycle'">
            <a-tag color="blue">每 {{ record.cycleValue }} {{ record.cycleUnit }}</a-tag>
          </template>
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
    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑保养定义' : '新增保养定义'" @ok="onSubmit" :confirm-loading="submitting" width="550">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="定义编号"><a-input v-model:value="formData.defNo" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="定义名称" :rules="[{ required: true }]"><a-input v-model:value="formData.defName" placeholder="如 冲压模具日常保养" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="模具分类" :rules="[{ required: true }]"><a-select v-model:value="formData.categoryNo" placeholder="请选择" :options="categoryFormOptions" @change="onCategoryChange" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="保养类型"><a-input v-model:value="formData.cycleType" placeholder="如 使用次数/天数" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="周期值" :rules="[{ required: true }]"><a-input-number v-model:value="formData.cycleValue" :min="1" style="width:100%" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="周期单位"><a-select v-model:value="formData.cycleUnit" placeholder="请选择" :options="[{label:'次',value:'次'},{label:'天',value:'天'}]" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="保养内容"><a-textarea v-model:value="formData.maintenanceContent" :rows="3" placeholder="请输入保养内容" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" /></a-form-item>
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
import { getMoldCycleMaintDefList, createMoldCycleMaintDef, updateMoldCycleMaintDef, deleteMoldCycleMaintDef, getMoldCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ categoryNo: '', defName: '' })
const statusOptions = STATUS_OPTIONS
const categoryFilterOptions = ref([])
const categoryFormOptions = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getMoldCycleMaintDefList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive({ defNo: '', defName: '', categoryNo: '', categoryName: '', cycleType: '使用次数', cycleValue: 1, cycleUnit: '次', maintenanceContent: '', status: '启用', remark: '' })
const columns = [
  { title: '编号', dataIndex: 'defNo', width: 100 },
  { title: '名称', dataIndex: 'defName', width: 180 },
  { title: '分类', dataIndex: 'categoryName', width: 110 },
  { title: '周期', dataIndex: 'cycle', width: 120 },
  { title: '保养内容', dataIndex: 'maintenanceContent', ellipsis: true },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onCategoryChange(val) { const c = categoryFormOptions.value.find(o => o.value === val); formData.categoryName = c ? c.label : '' }
function onAdd() { editId.value = null; Object.assign(formData, { defNo: `MCMD${String(Date.now()).slice(-4)}`, defName: '', categoryNo: '', categoryName: '', cycleType: '使用次数', cycleValue: 1, cycleUnit: '次', maintenanceContent: '', status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.defName || !formData.categoryNo || !formData.cycleValue) { message.warning('请填写必填项'); return }
  submitting.value = true
  try { editId.value ? await updateMoldCycleMaintDef(editId.value, formData) : await createMoldCycleMaintDef(formData); message.success(editId.value ? '更新成功' : '创建成功'); showModal.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
onMounted(async () => {
  const res = await getMoldCategoryList({ page: 1, pageSize: 999 })
  const cats = (res.records || []).map(r => ({ label: r.name, value: r.code }))
  categoryFilterOptions.value = [{ label: '全部', value: '' }, ...cats]
  categoryFormOptions.value = cats
})
onRefresh()
</script>
