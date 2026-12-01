<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="箱号"><a-input v-model:value="query.code" placeholder="请输入周转箱编号" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增周转箱</a-button>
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

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑周转箱' : '新增周转箱'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="周转箱编号" :rules="[{ required: true }]"><a-input v-model:value="formData.code" placeholder="请输入周转箱编号" /></a-form-item>
        <a-form-item label="周转箱名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="请输入周转箱名称" /></a-form-item>
        <a-form-item label="类型"><a-input v-model:value="formData.type" placeholder="请输入类型" /></a-form-item>
        <a-form-item label="容量"><a-input-number v-model:value="formData.capacity" style="width: 100%" placeholder="请输入容量" /></a-form-item>
        <a-form-item label="材质"><a-input v-model:value="formData.material" placeholder="请输入材质" /></a-form-item>
        <a-form-item label="尺寸"><a-input v-model:value="formData.size" placeholder="长x宽x高(mm)" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入备注" /></a-form-item>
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
import { getTransportBoxList, createTransportBox, updateTransportBox, deleteTransportBox } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ code: '', status: '' })
const statusOptions = STATUS_OPTIONS
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getTransportBoxList)

const columns = [
  { title: '周转箱编号', dataIndex: 'code', width: 130 },
  { title: '周转箱名称', dataIndex: 'name', width: 150 },
  { title: '类型', dataIndex: 'type', width: 100 },
  { title: '容量', dataIndex: 'capacity', width: 80 },
  { title: '材质', dataIndex: 'material', width: 100 },
  { title: '尺寸', dataIndex: 'size', width: 130 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateTransportBox(editId.value, formData)
    else await createTransportBox(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteTransportBox(id); message.success('删除成功'); onRefresh() }

onRefresh()
</script>