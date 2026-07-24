<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="配置名称"><a-input v-model:value="query.configName" placeholder="请输入配置名称" allow-clear /></a-form-item>
      <a-form-item label="设备编码"><a-input v-model:value="query.equipCode" placeholder="请输入设备编码" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增配置</a-button>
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

    <a-modal v-model:open="showModal" :title="editId ? '编辑配置' : '新增配置'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="配置编号"><a-input v-model:value="formData.configNo" placeholder="请输入配置编号" /></a-form-item>
        <a-form-item label="配置名称"><a-input v-model:value="formData.configName" placeholder="请输入配置名称" /></a-form-item>
        <a-form-item label="设备编码"><a-input v-model:value="formData.equipCode" placeholder="请输入设备编码" /></a-form-item>
        <a-form-item label="点检项目"><a-input v-model:value="formData.checkProject" placeholder="请输入点检项目" /></a-form-item>
        <a-form-item label="点检标准"><a-textarea v-model:value="formData.checkStandard" :rows="2" placeholder="请输入点检标准" /></a-form-item>
        <a-form-item label="点检周期(天)"><a-input-number v-model:value="formData.checkCycle" style="width: 100%" placeholder="请输入点检周期" /></a-form-item>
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
import { getEquipmentCheckConfigList, createEquipmentCheckConfig, updateEquipmentCheckConfig, deleteEquipmentCheckConfig } from '@/api/modules/basic-data'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ configName: '', equipCode: '' })
const statusOptions = STATUS_OPTIONS
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive<Object>({})

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentCheckConfigList)

const columns = [
  { title: '配置编号', dataIndex: 'configNo', width: 130 },
  { title: '配置名称', dataIndex: 'configName', width: 150 },
  { title: '设备编码', dataIndex: 'equipCode', width: 120 },
  { title: '点检项目', dataIndex: 'checkProject', width: 130 },
  { title: '点检标准', dataIndex: 'checkStandard', width: 180 },
  { title: '点检周期(天)', dataIndex: 'checkCycle', width: 110 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() {
  submitting.value = true
  try {
    if (editId.value) await updateEquipmentCheckConfig(editId.value, formData)
    else await createEquipmentCheckConfig(formData)
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
async function onDelete(id) { await deleteEquipmentCheckConfig(id); message.success('删除成功'); onRefresh() }

onRefresh()
</script>