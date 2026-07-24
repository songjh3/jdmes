<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="盘点单号"><a-input v-model:value="query.docNo" placeholder="请输入盘点单号" allow-clear /></a-form-item>
      <a-form-item label="仓库"><a-select v-model:value="query.warehouse" placeholder="全部" style="width:120px" :options="warehouseOptions" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增盘点</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="总盘点单" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="待盘点" :value="summary.pending" :value-style="{ color: '#faad14' }" /></a-col>
        <a-col :span="6"><a-statistic title="已完成" :value="summary.done" :value-style="{ color: '#52c41a' }" /></a-col>
        <a-col :span="6"><a-statistic title="差异笔数" :value="summary.totalDiff" :value-style="{ color: summary.totalDiff > 0 ? '#ff4d4f' : '#52c41a' }" /></a-col>
      </a-row>

      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <a-tag :color="record.status === '已完成' ? 'success' : record.status === '盘点中' ? 'processing' : 'warning'">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.dataIndex === 'diffCount'">
            <a-badge :count="record.diffCount" :number-style="{ backgroundColor: record.diffCount > 0 ? '#ff4d4f' : '#52c41a' }" />
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onViewDetail(record)">详情</a-button>
              <a-button v-if="record.status === '待盘点'" type="link" size="small" style="color:#1890ff" @click="onStartCheck(record)">开始盘点</a-button>
              <a-button v-if="record.status === '盘点中'" type="link" size="small" style="color:#52c41a" @click="onCompleteCheck(record)">完成盘点</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增盘点弹窗 -->
    <a-modal v-model:open="showModal" title="新增库存盘点" @ok="onSubmit" :confirm-loading="submitting" width="600">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="盘点单号"><a-input v-model:value="formData.docNo" disabled /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="盘点仓库" :rules="[{ required: true }]">
              <a-select v-model:value="formData.warehouse" :options="warehouseOptions.filter(o => o.value)" placeholder="请选择仓库" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="盘点类型"><a-select v-model:value="formData.checkType" :options="checkTypeOptions" placeholder="请选择" /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="盘点人"><a-input v-model:value="formData.checker" placeholder="请输入盘点人" /></a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="盘点范围">
          <a-radio-group v-model:value="formData.scope">
            <a-radio value="all">全仓盘点</a-radio>
            <a-radio value="part">抽样盘点</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入盘点备注" /></a-form-item>
      </a-form>
    </a-modal>

    <!-- 盘点详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="盘点单详情" :footer="null" width="900">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="盘点单号">{{ detailData.docNo }}</a-descriptions-item>
          <a-descriptions-item label="仓库">{{ detailData.warehouse }}</a-descriptions-item>
          <a-descriptions-item label="状态"><a-tag :color="detailData.status === '已完成' ? 'success' : 'warning'">{{ detailData.status }}</a-tag></a-descriptions-item>
          <a-descriptions-item label="盘点类型">{{ detailData.checkType || '全仓盘点' }}</a-descriptions-item>
          <a-descriptions-item label="盘点人">{{ detailData.checker }}</a-descriptions-item>
          <a-descriptions-item label="盘点时间">{{ detailData.checkTime || '-' }}</a-descriptions-item>
        </a-descriptions>
        <a-divider>盘点明细</a-divider>
        <a-table :data-source="detailItems" :columns="detailColumns" row-key="materialNo" :pagination="false" size="small" bordered>
          <template #bodyCell="{ column, record }">
            <template v-if="column.dataIndex === 'diffQty'">
              <span :style="{ color: record.diffQty !== 0 ? '#ff4d4f' : '#52c41a', fontWeight: 600 }">
                {{ record.diffQty > 0 ? '+' : '' }}{{ record.diffQty }}
              </span>
            </template>
          </template>
        </a-table>
      </template>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getCheckOrderList, createCheckOrder, updateCheckOrder } from '@/api/modules/basic-data'

const query = reactive({ docNo: '', warehouse: '', status: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待盘点', value: '待盘点' },
  { label: '盘点中', value: '盘点中' }, { label: '已完成', value: '已完成' },
]
const warehouseOptions = [
  { label: '全部', value: '' }, { label: '原材料仓', value: '原材料仓' },
  { label: '半成品仓', value: '半成品仓' }, { label: '成品仓', value: '成品仓' },
  { label: '辅料仓', value: '辅料仓' },
]
const checkTypeOptions = [
  { label: '全仓盘点', value: '全仓盘点' }, { label: '抽样盘点', value: '抽样盘点' },
  { label: '循环盘点', value: '循环盘点' }, { label: '动态盘点', value: '动态盘点' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getCheckOrderList)

const showModal = ref(false)
const submitting = ref(false)
const formData = reactive({ docNo: '', warehouse: '', checker: '', checkType: '全仓盘点', scope: 'all', remark: '' })

const detailVisible = ref(false)
const detailData = ref(null)
const detailItems = ref([])

const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    pending: data.filter(d => d.status === '待盘点').length,
    done: data.filter(d => d.status === '已完成').length,
    totalDiff: data.reduce((sum, d) => sum + (d.diffCount || 0), 0),
  }
})

const columns = [
  { title: '盘点单号', dataIndex: 'docNo', width: 160 },
  { title: '仓库', dataIndex: 'warehouse', width: 120 },
  { title: '盘点类型', dataIndex: 'checkType', width: 100 },
  { title: '盘点人', dataIndex: 'checker', width: 90 },
  { title: '盘点时间', dataIndex: 'checkTime', width: 160 },
  { title: '差异笔数', dataIndex: 'diffCount', width: 100 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 150, fixed: 'right' },
]

const detailColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 140 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '系统库存', dataIndex: 'sysQty', width: 90 },
  { title: '实盘数量', dataIndex: 'actualQty', width: 90 },
  { title: '差异数量', dataIndex: 'diffQty', width: 90 },
  { title: '差异原因', dataIndex: 'reason', width: 120 },
]

function onAdd() {
  formData.docNo = 'CHK' + Date.now().toString().slice(-8)
  formData.warehouse = ''
  formData.checker = ''
  formData.checkType = '全仓盘点'
  formData.scope = 'all'
  formData.remark = ''
  showModal.value = true
}

async function onSubmit() {
  if (!formData.warehouse) { message.warning('请选择盘点仓库'); return }
  if (!formData.checker) { message.warning('请输入盘点人'); return }
  submitting.value = true
  try {
    await createCheckOrder({
      ...formData, checkTime: '', diffCount: 0, status: '待盘点',
    })
    message.success('盘点单创建成功')
    showModal.value = false
    onRefresh()
  } catch { message.error('创建失败') } finally { submitting.value = false }
}

function onViewDetail(record) {
  detailData.value = record
  detailItems.value = [
    { materialNo: '330000025', materialName: '外壳筒身', sysQty: 320, actualQty: 318, diffQty: -2, reason: '损耗' },
    { materialNo: '330000026', materialName: '内胆组件', sysQty: 180, actualQty: 180, diffQty: 0, reason: '' },
    { materialNo: '440000010', materialName: '压缩机', sysQty: 85, actualQty: 85, diffQty: 0, reason: '' },
    { materialNo: '550000003', materialName: '控制器主板', sysQty: 60, actualQty: 58, diffQty: -2, reason: '损坏' },
    { materialNo: '660000008', materialName: '铜管组件', sysQty: 450, actualQty: 455, diffQty: 5, reason: '多入库' },
  ]
  detailVisible.value = true
}

async function onStartCheck(record) {
  try {
    await updateCheckOrder(record.id, { status: '盘点中' })
    message.success('开始盘点')
    onRefresh()
  } catch { message.error('操作失败') }
}

async function onCompleteCheck(record) {
  try {
    await updateCheckOrder(record.id, { status: '已完成', checkTime: new Date().toLocaleString(), diffCount: Math.floor(Math.random() * 3) })
    message.success('盘点完成')
    onRefresh()
  } catch { message.error('操作失败') }
}

onRefresh()
</script>
