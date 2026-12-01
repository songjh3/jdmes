<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="库位编码"><a-input v-model:value="query.code" placeholder="请输入编码" allow-clear /></a-form-item>
      <a-form-item label="库位名称"><a-input v-model:value="query.name" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增库位</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'usage'">
            <a-progress :percent="Math.round(record.usedCount / record.capacity * 100)" :stroke-color="record.usedCount >= record.capacity ? '#ff4d4f' : '#1890ff'" size="small" />
            <span style="font-size:12px;color:#999">{{ record.usedCount }}/{{ record.capacity }}</span>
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
    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑模具库位' : '新增模具库位'" @ok="onSubmit" :confirm-loading="submitting" width="500">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="库位编码"><a-input v-model:value="formData.code" placeholder="如 ML001" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="库位名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="如 模具库位A" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="库位类型"><a-input v-model:value="formData.type" placeholder="如 冲压模具区" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="容量(套)"><a-input-number v-model:value="formData.capacity" :min="1" style="width:100%" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="所属仓库"><a-input v-model:value="formData.warehouse" placeholder="如 模具库" /></a-form-item>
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
import { getMoldLocationList, createMoldLocation, updateMoldLocation, deleteMoldLocation } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ code: '', name: '' })
const statusOptions = STATUS_OPTIONS
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getMoldLocationList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive({ code: '', name: '', type: '', capacity: 10, usedCount: 0, warehouse: '', status: '启用', remark: '' })
const columns = [
  { title: '编码', dataIndex: 'code', width: 90 }, { title: '名称', dataIndex: 'name', width: 120 },
  { title: '类型', dataIndex: 'type', width: 110 }, { title: '仓库', dataIndex: 'warehouse', width: 90 },
  { title: '使用情况', dataIndex: 'usage', width: 140 },
  { title: '状态', dataIndex: 'status', width: 70 }, { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onAdd() { editId.value = null; Object.assign(formData, { code: `ML${String(Date.now()).slice(-3)}`, name: '', type: '', capacity: 10, usedCount: 0, warehouse: '模具库', status: '启用', remark: '' }); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.name) { message.warning('请填写库位名称'); return }
  submitting.value = true
  try { editId.value ? await updateMoldLocation(editId.value, formData) : await createMoldLocation(formData); message.success(editId.value ? '更新成功' : '创建成功'); showModal.value = false; onRefresh() }
  catch {} finally { submitting.value = false }
}
onRefresh()
</script>
