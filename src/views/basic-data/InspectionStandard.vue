<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="标准编号"><a-input v-model:value="query.standardNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="物料分类"><a-select v-model:value="query.categoryNo" placeholder="全部" style="width:140px" :options="categoryFilterOptions" allow-clear /></a-form-item>
      <a-form-item label="检验类型"><a-select v-model:value="query.inspectionType" placeholder="全部" style="width:130px" :options="inspectionTypeOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增检验标准</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'checkMode'"><a-tag :color="record.checkMode === 'quantitative' ? 'blue' : 'default'">{{ record.checkMode === 'quantitative' ? '定量' : '定性' }}</a-tag></template>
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
    <a-modal v-model:open="showModal" :title="editId ? '编辑检验标准' : '新增检验标准'" @ok="onSubmit" :confirm-loading="submitting" width="750" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="标准编号"><a-input v-model:value="formData.standardNo" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="标准名称" :rules="[{ required: true }]"><a-input v-model:value="formData.standardName" placeholder="如 钣金件首检标准" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="物料分类" :rules="[{ required: true }]"><a-select v-model:value="formData.categoryNo" placeholder="请选择分类" :options="categoryFormOptions" @change="onCategoryChange" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="检验类型" :rules="[{ required: true }]"><a-select v-model:value="formData.inspectionType" placeholder="请选择" :options="inspectionTypeOptions.filter(o => o.value)" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" /></a-form-item>

        <!-- 检验项目列表 -->
        <div class="check-items-section">
          <div class="check-items-header">
            <span class="check-items-title">检验项目</span>
            <a-button type="link" size="small" @click="addCheckItem"><plus-outlined /> 添加检验项</a-button>
          </div>
          <a-table
            :data-source="formData.checkItems"
            :columns="checkItemColumns"
            :pagination="false"
            :row-key="(_, index) => index"
            size="small"
            class="check-item-table"
          >
            <template #bodyCell="{ column, record, index }">
              <template v-if="column.dataIndex === 'name'">
                <a-input v-model:value="record.name" placeholder="项目名称" size="small" />
              </template>
              <template v-else-if="column.dataIndex === 'mode'">
                <a-select v-model:value="record.mode" size="small" style="width:100%">
                  <a-select-option value="qualitative">定性</a-select-option>
                  <a-select-option value="quantitative">定量</a-select-option>
                </a-select>
              </template>
              <template v-else-if="column.dataIndex === 'unit'">
                <a-input v-model:value="record.unit" placeholder="如 mm" size="small" :disabled="record.mode !== 'quantitative'" />
              </template>
              <template v-else-if="column.dataIndex === 'min'">
                <a-input-number v-model:value="record.min" placeholder="下限" size="small" style="width:100%" :step="1" :disabled="record.mode !== 'quantitative'" />
              </template>
              <template v-else-if="column.dataIndex === 'max'">
                <a-input-number v-model:value="record.max" placeholder="上限" size="small" style="width:100%" :step="1" :disabled="record.mode !== 'quantitative'" />
              </template>
              <template v-else-if="column.dataIndex === 'action'">
                <a-button type="link" danger size="small" @click="formData.checkItems.splice(index, 1)"><delete-outlined /></a-button>
              </template>
            </template>
          </a-table>
          <a-empty v-if="formData.checkItems.length === 0" :image-style="{height:'40px'}" description="请点击上方添加检验项" />
        </div>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getInspectionStandardList, createInspectionStandard, updateInspectionStandard, deleteInspectionStandard, getMaterialCategoryList } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ standardNo: '', categoryNo: '', inspectionType: '' })
const statusOptions = STATUS_OPTIONS
const inspectionTypeOptions = [
  { label: '全部', value: '' }, { label: '首检', value: '首检' },
  { label: '末检', value: '末检' }, { label: '巡检', value: '巡检' }, { label: 'OQC成品检', value: 'OQC成品检' },
]
const categoryFilterOptions = ref([])
const categoryFormOptions = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getInspectionStandardList)
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ standardNo: '', standardName: '', categoryNo: '', categoryName: '', inspectionType: '', checkItems: [], status: '启用', remark: '' })

const columns = [
  { title: '标准编号', dataIndex: 'standardNo', width: 110 },
  { title: '分类', dataIndex: 'categoryName', width: 100 },
  { title: '标准名称', dataIndex: 'standardName', width: 180 },
  { title: '检验类型', dataIndex: 'inspectionType', width: 100 },
  { title: '检验模式', dataIndex: 'checkMode', width: 80 },
  { title: '检验项数', width: 80, align: 'center', customRender: ({ record }) => (record.checkItems || []).length },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

const checkItemColumns = [
  { title: '检验项目', dataIndex: 'name' },
  { title: '检验方式', dataIndex: 'mode', width: 110 },
  { title: '检测单位', dataIndex: 'unit', width: 110 },
  { title: '上限', dataIndex: 'max', width: 110 },
  { title: '下限', dataIndex: 'min', width: 110 },
  { title: '操作', dataIndex: 'action', width: 60, align: 'center' },
]

function addCheckItem() {
  formData.checkItems.push({ name: '', mode: 'qualitative', unit: '', target: null, min: null, max: null })
}

function onCategoryChange(val) {
  const cat = categoryFormOptions.value.find(c => c.value === val)
  formData.categoryName = cat ? cat.label : ''
}

function onAdd() {
  editId.value = null
  Object.assign(formData, { standardNo: `IST${String(Date.now()).slice(-4)}`, standardName: '', categoryNo: '', categoryName: '', inspectionType: '', checkItems: [], status: '启用', remark: '' })
  showModal.value = true
}

function onEdit(record) {
  editId.value = record.id
  Object.assign(formData, { ...record, checkItems: (record.checkItems || []).map(item => ({ ...item })) })
  showModal.value = true
}

async function onSubmit() {
  if (!formData.standardName || !formData.categoryNo || !formData.inspectionType) { message.warning('请填写必填项'); return }
  submitting.value = true
  try {
    editId.value ? await updateInspectionStandard(editId.value, formData) : await createInspectionStandard(formData)
    message.success(editId.value ? '更新成功' : '创建成功')
    showModal.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onDelete(id) {
  await deleteInspectionStandard(id)
  message.success('删除成功')
  onRefresh()
}

onMounted(async () => {
  const res = await getMaterialCategoryList({ page: 1, pageSize: 999 })
  const cats = (res.records || []).map(r => ({ label: r.name, value: r.code }))
  categoryFilterOptions.value = [{ label: '全部', value: '' }, ...cats]
  categoryFormOptions.value = cats
})

onRefresh()
</script>

<style scoped>
.check-items-section { margin-top: 12px; border: 1px solid #f0f0f0; border-radius: 6px; padding: 12px; }
.check-items-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.check-items-title { font-size: 14px; font-weight: 600; }
.check-item-table { margin-top: 4px; }
</style>
