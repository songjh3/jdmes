<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="编码"><a-input v-model:value="query.code" placeholder="请输入编码" allow-clear /></a-form-item>
      <a-form-item label="名称"><a-input v-model:value="query.name" placeholder="请输入名称" allow-clear /></a-form-item>
      <a-form-item label="分类"><a-select v-model:value="query.category" placeholder="全部" style="width:120px" :options="categoryOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增关键件</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
              <a-button type="link" size="small" danger @click="onDelete(record.id)">删除</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showModal" :title="editId ? '编辑关键件' : '新增关键件'" @ok="onSubmit" :confirm-loading="submitting" width="550">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="编码"><a-input v-model:value="formData.code" placeholder="如 KP001" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="名称"><a-input v-model:value="formData.name" placeholder="如 压缩机KR16" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="分类"><a-select v-model:value="formData.category" :options="categoryOptions.filter(o => o.value)" placeholder="请选择分类" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="规格"><a-input v-model:value="formData.spec" placeholder="规格型号" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="供应商"><a-input v-model:value="formData.supplier" placeholder="供应商" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="单位"><a-input v-model:value="formData.unit" placeholder="如：台、块、个" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="备注信息" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { message, Modal } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getKeyPartDefList, createKeyPartDef, updateKeyPartDef, deleteKeyPartDef } from '@/api/modules/basic-data'

const query = reactive({ code: '', name: '', category: '' })
const categoryOptions = [
  { label: '全部', value: '' }, { label: '核心部件', value: '核心部件' },
  { label: '电控部件', value: '电控部件' }, { label: '换热部件', value: '换热部件' },
  { label: '阀部件', value: '阀部件' }, { label: '其他', value: '其他' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getKeyPartDefList)

const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ code: '', name: '', category: '', spec: '', supplier: '', unit: '台', status: '启用', remark: '' })

const columns = [
  { title: '编码', dataIndex: 'code', width: 100 },
  { title: '名称', dataIndex: 'name', width: 160 },
  { title: '分类', dataIndex: 'category', width: 100 },
  { title: '规格', dataIndex: 'spec', width: 150 },
  { title: '供应商', dataIndex: 'supplier', width: 140 },
  { title: '单位', dataIndex: 'unit', width: 60 },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() {
  editId.value = null
  Object.assign(formData, { code: `KP${String(Date.now()).slice(-4)}`, name: '', category: '', spec: '', supplier: '', unit: '台', status: '启用', remark: '' })
  showModal.value = true
}

function onEdit(record) {
  editId.value = record.id
  Object.assign(formData, record)
  showModal.value = true
}

async function onSubmit() {
  if (!formData.name) { message.warning('请填写名称'); return }
  submitting.value = true
  try {
    if (editId.value) await updateKeyPartDef(editId.value, formData)
    else await createKeyPartDef(formData)
    message.success(editId.value ? '更新成功' : '创建成功')
    showModal.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onDelete(id) {
  Modal.confirm({
    title: '确认删除', content: '确定要删除此关键件定义吗？',
    onOk: async () => { await deleteKeyPartDef(id); message.success('删除成功'); onRefresh() },
  })
}

onRefresh()
</script>
