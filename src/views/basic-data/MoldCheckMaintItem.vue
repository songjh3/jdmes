<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具分类"><a-select v-model:value="query.categoryNo" placeholder="全部" style="width:150px" :options="categoryFilterOptions" allow-clear /></a-form-item>
      <a-form-item label="项目类型"><a-select v-model:value="query.itemType" placeholder="全部" style="width:120px" :options="itemTypeOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增点检保养项</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'itemType'"><a-tag :color="record.itemType === '保养' ? 'green' : record.itemType === '上模点检' ? 'blue' : 'orange'">{{ record.itemType }}</a-tag></template>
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
    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑点检保养项' : '新增点检保养项'" @ok="onSubmit" :confirm-loading="submitting" width="550">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="模具分类" :rules="[{ required: true }]"><a-select v-model:value="formData.categoryNo" placeholder="请选择分类" :options="categoryFormOptions" @change="onCategoryChange" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="项目类型" :rules="[{ required: true }]"><a-select v-model:value="formData.itemType" placeholder="请选择" :options="itemTypeOptions.filter(o => o.value)" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="项目名称" :rules="[{ required: true }]"><a-input v-model:value="formData.itemName" placeholder="如 模具安装牢固度" /></a-form-item>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="检查方法"><a-input v-model:value="formData.checkMethod" placeholder="如 目视+手感" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="标准"><a-input v-model:value="formData.standard" placeholder="如 无松动、无偏移" /></a-form-item></a-col>
        </a-row>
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
import { getMoldCheckMaintItemList, createMoldCheckMaintItem, updateMoldCheckMaintItem, deleteMoldCheckMaintItem, getMoldCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ categoryNo: '', itemType: '' })
const statusOptions = STATUS_OPTIONS
const itemTypeOptions = [
  { label: '全部', value: '' }, { label: '上模点检', value: '上模点检' },
  { label: '下模点检', value: '下模点检' }, { label: '保养', value: '保养' },
]
const categoryFilterOptions = ref([])
const categoryFormOptions = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getMoldCheckMaintItemList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive({ categoryNo: '', categoryName: '', itemType: '', itemName: '', checkMethod: '', standard: '', status: '启用', remark: '' })
const columns = [
  { title: '模具分类', dataIndex: 'categoryName', width: 110 },
  { title: '项目类型', dataIndex: 'itemType', width: 100 },
  { title: '项目名称', dataIndex: 'itemName', width: 160 },
  { title: '检查方法', dataIndex: 'checkMethod', width: 120 },
  { title: '标准', dataIndex: 'standard', ellipsis: true },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onCategoryChange(val) { const c = categoryFormOptions.value.find(o => o.value === val); formData.categoryName = c ? c.label : '' }
function onAdd() { editId.value = null; Object.assign(formData, { categoryNo: '', categoryName: '', itemType: '', itemName: '', checkMethod: '', standard: '', status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.categoryNo || !formData.itemType || !formData.itemName) { message.warning('请填写必填项'); return }
  submitting.value = true
  try { editId.value ? await updateMoldCheckMaintItem(editId.value, formData) : await createMoldCheckMaintItem(formData); message.success(editId.value ? '更新成功' : '创建成功'); showModal.value = false; onRefresh() }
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
