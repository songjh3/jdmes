<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料编码"><a-input v-model:value="query.code" placeholder="请输入物料编码" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.name" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="物料分类"><a-select v-model:value="query.category" placeholder="全部" style="width: 120px" :options="categoryOptions" allow-clear /></a-form-item>
      <a-form-item label="物料形态"><a-select v-model:value="query.type" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增物料</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange" :scroll="{ x: 1500 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record.id)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑物料' : '新增物料'" @ok="onSubmit" :confirm-loading="submitting" :width="600">
      <a-form layout="vertical">
        <a-form-item label="物料编码" :rules="[{ required: true }]"><a-input v-model:value="formData.code" placeholder="请输入物料编码" /></a-form-item>
        <a-form-item label="物料名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="请输入物料名称" /></a-form-item>
        <a-form-item label="物料规格"><a-input v-model:value="formData.spec" placeholder="请输入物料规格" /></a-form-item>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="物料分类"><a-select v-model:value="formData.category" :options="categoryOptions.filter(o => o.value)" placeholder="请选择分类" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="物料形态"><a-select v-model:value="formData.type" :options="typeOptions.filter(o => o.value)" placeholder="请选择形态" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="单位"><a-input v-model:value="formData.unit" placeholder="请输入单位" /></a-form-item>
        <a-row :gutter="16">
          <a-col :span="8"><a-form-item label="安全库存"><a-input-number v-model:value="formData.safeStock" style="width: 100%" :min="0" /></a-form-item></a-col>
          <a-col :span="8"><a-form-item label="最大库存"><a-input-number v-model:value="formData.maxStock" style="width: 100%" :min="0" /></a-form-item></a-col>
          <a-col :span="8"><a-form-item label="标准工时(分钟)"><a-input-number v-model:value="formData.stdTime" style="width: 100%" :min="0" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getMaterialList, createMaterial, updateMaterial, deleteMaterial } from '@/api/modules/basic-data'
import { MATERIAL_TYPE_OPTIONS, STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ code: '', name: '', category: '', type: '', status: '' })
const typeOptions = MATERIAL_TYPE_OPTIONS
const statusOptions = STATUS_OPTIONS
const categoryOptions = [
  { label: '全部', value: '' }, { label: '钣金件', value: '钣金件' },
  { label: '冲压件', value: '冲压件' }, { label: '焊接件', value: '焊接件' },
  { label: '喷涂件', value: '喷涂件' }, { label: '搪瓷件', value: '搪瓷件' },
  { label: '电子件', value: '电子件' }, { label: '电气件', value: '电气件' },
  { label: '管路件', value: '管路件' }, { label: '包装材料', value: '包装材料' },
  { label: '标准件', value: '标准件' }, { label: '其他', value: '其他' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getMaterialList)

const columns = [
  { title: '物料编码', dataIndex: 'code', width: 160 },
  { title: '物料名称', dataIndex: 'name', width: 150 },
  { title: '物料规格', dataIndex: 'spec', width: 180 },
  { title: '物料分类', dataIndex: 'category', width: 90 },
  { title: '物料形态', dataIndex: 'type', width: 80 },
  { title: '单位', dataIndex: 'unit', width: 60 },
  { title: '安全库存', dataIndex: 'safeStock', width: 90 },
  { title: '最大库存', dataIndex: 'maxStock', width: 90 },
  { title: '标准工时', dataIndex: 'stdTime', width: 90 },
  { title: '创建时间', dataIndex: 'createTime', width: 170 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateMaterial(editId.value, formData)
    else await createMaterial(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteMaterial(id); message.success('删除成功'); onRefresh() }

onRefresh()
</script>