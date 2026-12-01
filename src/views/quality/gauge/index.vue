<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="量具编号"><a-input v-model:value="query.code" placeholder="请输入量具编号" allow-clear /></a-form-item>
      <a-form-item label="量具名称"><a-input v-model:value="query.name" placeholder="请输入量具名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusFilterOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增量具</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="量具总数" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="在用" :value="summary.active" /></a-col>
        <a-col :span="6"><a-statistic title="临期检定" :value="summary.due" /><a-tag v-if="summary.due > 0" color="warning" style="margin-top:4px">30天内到期</a-tag></a-col>
        <a-col :span="6"><a-statistic title="已过期" :value="summary.expired" /></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="gaugeStatus(record).color">{{ gaugeStatus(record).text }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onEdit(record)">编辑</a-button><a-popconfirm title="确认删除?" @confirm="onDelete(record.id)"><a-button type="link" danger size="small">删除</a-button></a-popconfirm></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showModal" :title="editId ? '编辑量具' : '新增量具'" @ok="onSubmit" :confirm-loading="submitting" :width="620">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="量具编号" :rules="[{ required: true }]"><a-input v-model:value="formData.code" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="量具名称" :rules="[{ required: true }]"><a-input v-model:value="formData.name" placeholder="如 数显卡尺0-150" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="量具类型"><a-select v-model:value="formData.type" :options="typeOptions" placeholder="请选择" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="规格/量程"><a-input v-model:value="formData.spec" placeholder="如 0-150mm" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="精度"><a-input v-model:value="formData.accuracy" placeholder="如 0.01mm" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="检定周期(月)"><a-input-number v-model:value="formData.calibrationCycle" style="width:100%" :min="1" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="上次检定日期"><a-input v-model:value="formData.lastCalDate" placeholder="如 2026-01-10" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="下次检定日期"><a-input v-model:value="formData.nextCalDate" placeholder="保存时自动计算" disabled /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="保管人"><a-input v-model:value="formData.keeper" placeholder="请输入保管人" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusFilterOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item></a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import dayjs from 'dayjs'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getGaugeList, createGauge, updateGauge, deleteGauge } from '@/api/modules/quality'

const query = reactive({ code: '', name: '', status: '' })
const typeOptions = [
  { label: '卡尺', value: '卡尺' }, { label: '千分尺', value: '千分尺' }, { label: '量规', value: '量规' },
  { label: '测厚仪', value: '测厚仪' }, { label: '电子秤', value: '电子秤' }, { label: '其他', value: '其他' },
]
const statusFilterOptions = [
  { label: '全部', value: '' }, { label: '在用', value: '在用' }, { label: '停用', value: '停用' }, { label: '待检定', value: '待检定' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ code: '', name: '', type: '卡尺', spec: '', accuracy: '', calibrationCycle: 12, lastCalDate: '', nextCalDate: '', keeper: '', status: '在用' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getGaugeList)

const columns = [
  { title: '量具编号', dataIndex: 'code', width: 90 },
  { title: '量具名称', dataIndex: 'name', width: 150 },
  { title: '类型', dataIndex: 'type', width: 80 },
  { title: '规格', dataIndex: 'spec', width: 100 },
  { title: '精度', dataIndex: 'accuracy', width: 90 },
  { title: '检定周期(月)', dataIndex: 'calibrationCycle', width: 100 },
  { title: '上次检定', dataIndex: 'lastCalDate', width: 110 },
  { title: '下次检定', dataIndex: 'nextCalDate', width: 110 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '保管人', dataIndex: 'keeper', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    active: data.filter(d => d.status === '在用').length,
    due: data.filter(d => gaugeStatus(d).text === '临期').length,
    expired: data.filter(d => gaugeStatus(d).text === '已过期').length,
  }
})

function gaugeStatus(record) {
  if (!record.nextCalDate) return { text: record.status, color: record.status === '在用' ? 'green' : 'default' }
  const daysLeft = dayjs(record.nextCalDate).diff(dayjs(), 'day')
  if (daysLeft < 0) return { text: '已过期', color: 'red' }
  if (daysLeft <= 30) return { text: '临期', color: 'orange' }
  return { text: record.status, color: record.status === '在用' ? 'green' : 'default' }
}

function genGaugeCode() {
  const maxId = tableData.value.reduce((max, r) => Math.max(max, r.id || 0), 0)
  return `G${String(maxId + 1).padStart(3, '0')}`
}

function onAdd() {
  editId.value = null
  Object.assign(formData, { code: genGaugeCode(), name: '', type: '卡尺', spec: '', accuracy: '', calibrationCycle: 12, lastCalDate: '', nextCalDate: '', keeper: '', status: '在用' })
  showModal.value = true
}

function onEdit(record) {
  editId.value = record.id
  Object.assign(formData, record)
  showModal.value = true
}

async function onSubmit() {
  if (!formData.code || !formData.name) { message.warning('请填写必填项'); return }
  if (formData.lastCalDate && formData.calibrationCycle) {
    formData.nextCalDate = dayjs(formData.lastCalDate).add(formData.calibrationCycle, 'month').format('YYYY-MM-DD')
  }
  submitting.value = true
  try {
    editId.value ? await updateGauge(editId.value, formData) : await createGauge(formData)
    message.success(editId.value ? '更新成功' : '创建成功')
    showModal.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onDelete(id) {
  await deleteGauge(id)
  message.success('删除成功')
  onRefresh()
}

onRefresh()
</script>
