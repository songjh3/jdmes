<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="编码"><a-input v-model:value="query.code" placeholder="请输入编码" allow-clear /></a-form-item>
      <a-form-item label="名称"><a-input v-model:value="query.name" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增分类</a-button></template>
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
    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑分类' : '新增分类'" @ok="onSubmit" :confirm-loading="submitting" width="500">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="分类编码"><a-input v-model:value="formData.code" placeholder="如 CAT001" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="分类名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="如 冲压件" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="上级分类"><a-input v-model:value="formData.parentCode" placeholder="留空为顶级分类" /></a-form-item>
        <a-form-item label="描述"><a-textarea v-model:value="formData.description" :rows="2" placeholder="分类描述" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getMaterialCategoryList, createMaterialCategory, updateMaterialCategory, deleteMaterialCategory } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ code: '', name: '' })
const statusOptions = STATUS_OPTIONS
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getMaterialCategoryList)
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ code: '', name: '', parentCode: '', description: '', status: '启用', remark: '' })
const columns = [
  { title: '编码', dataIndex: 'code', width: 100 }, { title: '名称', dataIndex: 'name', width: 120 },
  { title: '上级分类', dataIndex: 'parentCode', width: 100 }, { title: '描述', dataIndex: 'description', ellipsis: true },
  { title: '状态', dataIndex: 'status', width: 70 }, { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onAdd() { editId.value = null; Object.assign(formData, { code: `CAT${String(Date.now()).slice(-4)}`, name: '', parentCode: '', description: '', status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.name) { message.warning('请填写分类名称'); return }
  submitting.value = true
  try { editId.value ? await updateMaterialCategory(editId.value, formData) : await createMaterialCategory(formData); message.success(editId.value ? '更新成功' : '创建成功'); showModal.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
onRefresh()
</script>
