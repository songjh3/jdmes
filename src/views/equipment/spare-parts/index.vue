<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="备件编码"><a-input v-model:value="query.code" placeholder="请输入编码" allow-clear /></a-form-item>
      <a-form-item label="备件名称"><a-input v-model:value="query.name" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增备件</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.stock <= record.safeStock ? 'orange' : 'green'">{{ record.stock <= record.safeStock ? '偏低' : '正常' }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <FormModal :visible="showModal" title="备件管理" :submitting="submitting" :form-data="formData" @ok="handleSubmit" @cancel="closeModal">
      <a-form-item label="备件编码"><a-input v-model:value="formData.code" disabled /></a-form-item>
      <a-form-item label="备件名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" /></a-form-item>
      <a-form-item label="规格型号"><a-input v-model:value="formData.spec" /></a-form-item>
      <a-form-item label="适用设备"><a-input v-model:value="formData.equipName" /></a-form-item>
      <a-form-item label="库存数量"><a-input-number v-model:value="formData.stock" style="width:100%" :min="0" /></a-form-item>
      <a-form-item label="安全库存"><a-input-number v-model:value="formData.safeStock" style="width:100%" :min="0" /></a-form-item>
    </FormModal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import FormModal from '@/components/FormModal.vue'
import { useTableData } from '@/composables/useTableData'
import { useFormModal } from '@/composables/useFormModal'
import { getSparePartsList, createSparePart, updateSparePart, deleteSparePart } from '@/api/modules/equipment'
const query = reactive({ code: '', name: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getSparePartsList)
const { visible: showModal, submitting, formData, open, close, handleSubmit } = useFormModal({ onSubmit: async (data) => { if (editId.value) await updateSparePart(editId.value, data); else await createSparePart(data); onRefresh() } })
const editId = ref(null)
const columns = [
  { title: '备件编码', dataIndex: 'code', width: 130 }, { title: '备件名称', dataIndex: 'name', width: 150 },
  { title: '规格型号', dataIndex: 'spec', width: 150 }, { title: '适用设备', dataIndex: 'equipName', width: 150 },
  { title: '库存数量', dataIndex: 'stock', width: 80 }, { title: '安全库存', dataIndex: 'safeStock', width: 80 },
  { title: '库存状态', dataIndex: 'status', width: 80 }, { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
function onAdd() { editId.value = null; formData.code = `SP${String(Date.now()).slice(-6)}`; open() }
function onEdit(record) { editId.value = record.id; open(record) }
async function onDelete(id) { await deleteSparePart(id); message.success('删除成功'); onRefresh() }
function closeModal() { close() }
onRefresh()
</script>