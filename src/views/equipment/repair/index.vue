<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="设备编码"><a-input v-model:value="query.equipCode" placeholder="请输入设备编码" allow-clear /></a-form-item>
      <a-form-item label="设备名称"><a-input v-model:value="query.equipName" placeholder="请输入设备名称" allow-clear /></a-form-item>
      <a-form-item label="工单状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusFilterOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增报修</a-button>
        <a-button>导出</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'priority'"><a-tag :color="record.priority === '紧急' ? 'red' : 'default'">{{ record.priority }}</a-tag></template>
          <template v-if="column.dataIndex === 'status'"><a-tag :color="statusColor(record.status)">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onView(record)">查看</a-button>
              <a-popconfirm v-if="record.status === '待维修'" title="确认开始维修?" @confirm="onStart(record)">
                <a-button type="link" size="small">开始维修</a-button>
              </a-popconfirm>
              <a-button v-if="record.status === '维修中'" type="link" size="small" @click="onComplete(record)">完成维修</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增报修弹窗 -->
    <a-modal v-model:open="showAdd" title="新增设备报修" @ok="onAddSubmit" :confirm-loading="submitting" width="600" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-form-item label="选择设备" :rules="[{ required: true }]">
          <a-select v-model:value="formData.equipCode" :options="equipOptions" placeholder="请选择设备" @change="onEquipChange" show-search />
        </a-form-item>
        <div v-if="currentEquipInfo" class="equip-info-bar">
          <span>{{ currentEquipInfo.name }}</span>
          <a-tag color="blue" size="small">{{ currentEquipInfo.type }}</a-tag>
          <a-tag size="small">{{ currentEquipInfo.workshop }}</a-tag>
        </div>
        <a-form-item label="故障描述" :rules="[{ required: true }]">
          <a-textarea v-model:value="formData.faultDesc" placeholder="请描述故障现象" :rows="3" />
        </a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="报修人"><a-input v-model:value="formData.reportBy" placeholder="请输入报修人" /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="紧急程度">
              <a-radio-group v-model:value="formData.priority">
                <a-radio value="一般">一般</a-radio>
                <a-radio value="紧急">紧急</a-radio>
              </a-radio-group>
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>

    <!-- 完成维修弹窗 -->
    <a-modal v-model:open="showComplete" title="完成维修" @ok="onCompleteSubmit" :confirm-loading="submitting" width="560">
      <a-form layout="vertical">
        <a-form-item label="维修人"><a-input v-model:value="completeForm.repairBy" placeholder="请输入维修人" /></a-form-item>
        <a-form-item label="维修结果" :rules="[{ required: true }]">
          <a-textarea v-model:value="completeForm.repairResult" placeholder="请填写维修内容与结果" :rows="3" />
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 工单详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="维修工单详情" :footer="null" width="720">
      <a-descriptions v-if="detailData" :column="2" size="small" bordered>
        <a-descriptions-item label="维修单号" :span="2">{{ detailData.repairNo }}</a-descriptions-item>
        <a-descriptions-item label="设备编码">{{ detailData.equipCode }}</a-descriptions-item>
        <a-descriptions-item label="设备名称">{{ detailData.equipName }}</a-descriptions-item>
        <a-descriptions-item label="故障描述" :span="2">{{ detailData.faultDesc }}</a-descriptions-item>
        <a-descriptions-item label="报修人">{{ detailData.reportBy }}</a-descriptions-item>
        <a-descriptions-item label="报修时间">{{ detailData.reportTime }}</a-descriptions-item>
        <a-descriptions-item label="紧急程度"><a-tag :color="detailData.priority === '紧急' ? 'red' : 'default'">{{ detailData.priority }}</a-tag></a-descriptions-item>
        <a-descriptions-item label="状态"><a-tag :color="statusColor(detailData.status)">{{ detailData.status }}</a-tag></a-descriptions-item>
        <a-descriptions-item label="维修人">{{ detailData.repairBy || '-' }}</a-descriptions-item>
        <a-descriptions-item label="完成时间">{{ detailData.finishTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="维修结果" :span="2">{{ detailData.repairResult || '-' }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getEquipmentRepairList, createEquipmentRepair, startEquipmentRepair, completeEquipmentRepair, getEquipmentList } from '@/api/modules/equipment'

const query = reactive({ equipCode: '', equipName: '', status: '' })
const statusFilterOptions = [
  { label: '全部', value: '' }, { label: '待维修', value: '待维修' },
  { label: '维修中', value: '维修中' }, { label: '已完成', value: '已完成' },
]
const equipOptions = ref([])
const currentEquipInfo = ref(null)
const showAdd = ref(false)
const showComplete = ref(false)
const submitting = ref(false)
const formData = reactive({ equipCode: '', faultDesc: '', reportBy: '', priority: '一般' })
const completeForm = reactive({ id: null, repairBy: '', repairResult: '' })
const detailVisible = ref(false)
const detailData = ref(null)

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentRepairList)

const columns = [
  { title: '维修单号', dataIndex: 'repairNo', width: 140 },
  { title: '设备编码', dataIndex: 'equipCode', width: 110 },
  { title: '设备名称', dataIndex: 'equipName', width: 130 },
  { title: '故障描述', dataIndex: 'faultDesc', ellipsis: true },
  { title: '紧急程度', dataIndex: 'priority', width: 90 },
  { title: '报修人', dataIndex: 'reportBy', width: 90 },
  { title: '报修时间', dataIndex: 'reportTime', width: 160 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 180, fixed: 'right' },
]

function statusColor(status) {
  return { '待维修': 'orange', '维修中': 'processing', '已完成': 'success' }[status] || 'default'
}

async function onEquipChange(code) {
  currentEquipInfo.value = equipOptions.value.find(e => e.value === code) ? { code, name: equipOptions.value.find(e => e.value === code)?.label } : null
}

function onAdd() {
  formData.equipCode = ''; formData.faultDesc = ''; formData.reportBy = ''; formData.priority = '一般'
  currentEquipInfo.value = null
  showAdd.value = true
}

async function onAddSubmit() {
  if (!formData.equipCode) { message.warning('请选择设备'); return }
  if (!formData.faultDesc.trim()) { message.warning('请填写故障描述'); return }
  submitting.value = true
  try {
    await createEquipmentRepair({
      equipCode: formData.equipCode,
      equipName: currentEquipInfo.value?.name || '',
      faultDesc: formData.faultDesc,
      reportBy: formData.reportBy || '操作员',
      priority: formData.priority,
    })
    message.success('报修成功，已生成维修工单')
    showAdd.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onStart(record) {
  await startEquipmentRepair(record.id)
  message.success('已开始维修')
  onRefresh()
}

function onComplete(record) {
  completeForm.id = record.id
  completeForm.repairBy = record.repairBy || ''
  completeForm.repairResult = ''
  showComplete.value = true
}

async function onCompleteSubmit() {
  if (!completeForm.repairResult.trim()) { message.warning('请填写维修结果'); return }
  submitting.value = true
  try {
    await completeEquipmentRepair(completeForm.id, { repairBy: completeForm.repairBy, repairResult: completeForm.repairResult })
    message.success('维修完成，设备已恢复运行')
    showComplete.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

function onView(record) { detailData.value = record; detailVisible.value = true }

onMounted(async () => {
  const res = await getEquipmentList({ page: 1, pageSize: 999 })
  equipOptions.value = (res.records || []).map(r => ({ label: `${r.code} - ${r.name}`, value: r.code }))
})

onRefresh()
</script>

<style scoped>
.equip-info-bar { background: #f6f8fa; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
</style>
