<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="参数名称"><a-input v-model:value="query.paramName" placeholder="请输入参数名称" allow-clear /></a-form-item>
      <a-form-item label="所属模块"><a-select v-model:value="query.module" placeholder="全部" style="width: 120px" :options="moduleOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增参数</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <a-modal v-model:open="showModal" :title="editId ? '编辑参数' : '新增参数'" @ok="onSubmit" :confirm-loading="submitting" :width="650">
      <a-form layout="vertical">
        <a-form-item label="参数编号"><a-input v-model:value="formData.paramKey" disabled /></a-form-item>
        <a-form-item label="参数名称" :rules="[{ required: true }]"><a-input v-model:value="formData.paramName" placeholder="请输入参数名称" /></a-form-item>
        <a-form-item label="所属模块"><a-select v-model:value="formData.module" :options="moduleOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
        <a-form-item label="参数值" :rules="[{ required: true }]">
          <a-textarea v-if="formData.inputType === 'textarea'" v-model:value="formData.paramValue" :rows="3" :placeholder="formData.placeholder" />
          <a-input v-else v-model:value="formData.paramValue" :placeholder="formData.placeholder" />
        </a-form-item>
        <a-form-item label="参数说明"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入参数说明" /></a-form-item>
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
import { useTableData } from '@/composables/useTableData'
import { getSysParamList, createSysParam, updateSysParam } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ paramName: '', module: '' })
const statusOptions = STATUS_OPTIONS
const moduleOptions = [
  { label: '全部', value: '' }, { label: '质量管理', value: 'quality' },
  { label: '生产管理', value: 'production' }, { label: '设备管理', value: 'equipment' },
  { label: '系统管理', value: 'system' }, { label: '条码规则', value: 'barcode' },
]
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive<Object>({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getSysParamList)

const columns = [
  { title: '参数编号', dataIndex: 'paramKey', width: 150 },
  { title: '参数名称', dataIndex: 'paramName', width: 180 },
  { title: '所属模块', dataIndex: 'module', width: 100 },
  { title: '参数值', dataIndex: 'paramValue', width: 200, ellipsis: true },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); formData.paramKey = `SYS_${String(Date.now()).slice(-6)}`; formData.status = '启用'; showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  if (!formData.paramName || !formData.paramValue) { message.warning('请填写完整参数信息'); return }
  submitting.value = true
  try {
    if (editId.value) await updateSysParam(editId.value, formData)
    else await createSysParam(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
onRefresh()
</script>