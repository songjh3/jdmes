<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="车间"><a-input v-model:value="query.workshop" placeholder="请输入车间" allow-clear /></a-form-item>
      <a-form-item label="班次"><a-select v-model:value="query.shift" placeholder="全部" style="width: 110px" :options="shiftOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增交接班</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'shift'"><a-tag :color="record.shift === '白班' ? 'blue' : 'purple'">{{ record.shift }}</a-tag></template>
          <template v-if="column.dataIndex === 'abnormal'">
            <a-tag v-if="record.abnormal && record.abnormal !== '无'" color="error">{{ record.abnormal }}</a-tag>
            <span v-else>无</span>
          </template>
          <template v-if="column.dataIndex === 'action'"><a-button type="link" size="small" @click="onView(record)">查看</a-button></template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增交接班弹窗 -->
    <a-modal v-model:open="showAdd" title="新增交接班记录" @ok="onAddSubmit" :confirm-loading="submitting" width="640">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="车间" :rules="[{ required: true }]"><a-input v-model:value="formData.workshop" placeholder="如 钣金车间" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="班次" :rules="[{ required: true }]"><a-select v-model:value="formData.shift" :options="shiftOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="班组"><a-input v-model:value="formData.team" placeholder="如 冲压一班" /></a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="交班人" :rules="[{ required: true }]">
              <a-select v-model:value="formData.handoverBy" :options="employeeOptions" placeholder="请选择交班人" show-search option-filter-prop="label" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="接班人" :rules="[{ required: true }]">
              <a-select v-model:value="formData.receiveBy" :options="employeeOptions" placeholder="请选择接班人" show-search option-filter-prop="label" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="交接内容" :rules="[{ required: true }]">
          <a-textarea v-model:value="formData.content" placeholder="生产进度、设备状态、注意事项等" :rows="3" />
        </a-form-item>
        <a-form-item label="异常事项">
          <a-textarea v-model:value="formData.abnormal" placeholder="无异常填'无'" :rows="2" />
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 交接详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="交接班详情" :footer="null" width="640">
      <a-descriptions v-if="detailData" :column="2" size="small" bordered>
        <a-descriptions-item label="交接单号" :span="2">{{ detailData.handoverNo }}</a-descriptions-item>
        <a-descriptions-item label="车间">{{ detailData.workshop }}</a-descriptions-item>
        <a-descriptions-item label="班次"><a-tag :color="detailData.shift === '白班' ? 'blue' : 'purple'">{{ detailData.shift }}</a-tag></a-descriptions-item>
        <a-descriptions-item label="班组">{{ detailData.team }}</a-descriptions-item>
        <a-descriptions-item label="交接时间">{{ detailData.createTime }}</a-descriptions-item>
        <a-descriptions-item label="交班人">{{ detailData.handoverBy }}</a-descriptions-item>
        <a-descriptions-item label="接班人">{{ detailData.receiveBy }}</a-descriptions-item>
        <a-descriptions-item label="交接内容" :span="2">{{ detailData.content }}</a-descriptions-item>
        <a-descriptions-item label="异常事项" :span="2">
          <a-tag v-if="detailData.abnormal && detailData.abnormal !== '无'" color="error">{{ detailData.abnormal }}</a-tag>
          <span v-else>无</span>
        </a-descriptions-item>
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
import { getHandoverList, createHandover } from '@/api/modules/production'
import { getEmployeeList } from '@/api/modules/basic-data'

const query = reactive({ workshop: '', shift: '' })
const shiftOptions = [
  { label: '全部', value: '' }, { label: '白班', value: '白班' }, { label: '夜班', value: '夜班' },
]
const employeeOptions = ref([])
const showAdd = ref(false)
const submitting = ref(false)
const formData = reactive({ workshop: '', shift: '白班', team: '', handoverBy: '', receiveBy: '', content: '', abnormal: '无' })
const detailVisible = ref(false)
const detailData = ref(null)

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getHandoverList)

const columns = [
  { title: '交接单号', dataIndex: 'handoverNo', width: 140 },
  { title: '车间', dataIndex: 'workshop', width: 100 },
  { title: '班次', dataIndex: 'shift', width: 80 },
  { title: '班组', dataIndex: 'team', width: 100 },
  { title: '交班人', dataIndex: 'handoverBy', width: 90 },
  { title: '接班人', dataIndex: 'receiveBy', width: 90 },
  { title: '交接内容', dataIndex: 'content', ellipsis: true },
  { title: '异常事项', dataIndex: 'abnormal', ellipsis: true },
  { title: '交接时间', dataIndex: 'createTime', width: 160 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

function onAdd() {
  Object.assign(formData, { workshop: '', shift: '白班', team: '', handoverBy: '', receiveBy: '', content: '', abnormal: '无' })
  showAdd.value = true
}

async function onAddSubmit() {
  if (!formData.workshop) { message.warning('请填写车间'); return }
  if (!formData.handoverBy || !formData.receiveBy) { message.warning('请选择交班人与接班人'); return }
  if (!formData.content.trim()) { message.warning('请填写交接内容'); return }
  submitting.value = true
  try {
    await createHandover({ ...formData })
    message.success('交接班记录创建成功')
    showAdd.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

function onView(record) { detailData.value = record; detailVisible.value = true }

onMounted(async () => {
  const res = await getEmployeeList({ page: 1, pageSize: 999 })
  employeeOptions.value = (res.records || []).filter(e => e.status === '在职').map(e => ({ value: e.name, label: `${e.empNo} - ${e.name}` }))
})

onRefresh()
</script>
