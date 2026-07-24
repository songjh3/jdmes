<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="单据编号"><a-input v-model:value="query.docNo" placeholder="请输入单据编号" allow-clear /></a-form-item>
      <a-form-item label="工单号"><a-input v-model:value="query.orderNo" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增领料单</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="总领料单" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="待领料" :value="summary.pending" :value-style="{ color: '#faad14' }" /></a-col>
        <a-col :span="6"><a-statistic title="已领料" :value="summary.done" :value-style="{ color: '#52c41a' }" /></a-col>
        <a-col :span="6"><a-statistic title="总领料数量(件)" :value="summary.totalQty" /></a-col>
      </a-row>

      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <a-tag :color="record.status === '已领料' ? 'success' : record.status === '部分领料' ? 'processing' : 'warning'">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onViewDetail(record)">详情</a-button>
              <a-button v-if="record.status === '待领料'" type="link" size="small" style="color:#52c41a" @click="onConfirmIssue(record)">确认领料</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增领料单弹窗 -->
    <a-modal v-model:open="showModal" title="新增领料单" @ok="onSubmit" :confirm-loading="submitting" width="800" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="领料单号"><a-input v-model:value="formData.docNo" disabled /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="领料仓库"><a-select v-model:value="formData.warehouse" :options="warehouseOptions" placeholder="请选择仓库" /></a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="选择工单" :rules="[{ required: true }]">
          <a-select v-model:value="formData.orderNo" placeholder="请选择生产工单" :options="orderOptions" @change="onOrderChange" show-search option-filter-prop="label" />
        </a-form-item>
        <a-form-item label="领料人"><a-input v-model:value="formData.receiver" placeholder="请输入领料人姓名" /></a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入备注信息" /></a-form-item>

        <a-divider>发料清单（根据BOM自动计算）</a-divider>
        <a-table :data-source="bomItems" :columns="bomColumns" row-key="materialNo" :pagination="false" size="small" bordered>
          <template #bodyCell="{ column, record }">
            <template v-if="column.dataIndex === 'stock'">
              <span :style="{ color: record.stock < record.issueQty ? '#ff4d4f' : '#333' }">{{ record.stock }}</span>
            </template>
            <template v-if="column.dataIndex === 'issueQty'">
              <a-input-number v-model:value="record.issueQty" :min="0" :max="record.needQty" style="width:80px" size="small" />
            </template>
          </template>
        </a-table>
        <div v-if="bomItems.length === 0" style="text-align:center;padding:24px;color:#999;background:#fafafa;border-radius:4px;margin-top:8px">
          <a-empty description="请先选择工单，系统自动从BOM计算发料清单" />
        </div>
        <div v-else style="margin-top:8px;color:#666;font-size:12px">
          共 <b>{{ bomItems.length }}</b> 种物料，合计发料 <b>{{ totalIssueQty }}</b> 件
        </div>
      </a-form>
    </a-modal>

    <!-- 领料详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="领料单详情" :footer="null" width="800">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="领料单号">{{ detailData.docNo }}</a-descriptions-item>
          <a-descriptions-item label="工单号">{{ detailData.orderNo }}</a-descriptions-item>
          <a-descriptions-item label="状态"><a-tag :color="detailData.status === '已领料' ? 'success' : 'warning'">{{ detailData.status }}</a-tag></a-descriptions-item>
          <a-descriptions-item label="领料仓库">{{ detailData.warehouse }}</a-descriptions-item>
          <a-descriptions-item label="领料人">{{ detailData.receiver || '-' }}</a-descriptions-item>
          <a-descriptions-item label="领料时间">{{ detailData.issueTime || '-' }}</a-descriptions-item>
        </a-descriptions>
        <a-divider>物料明细</a-divider>
        <a-table :data-source="detailItems" :columns="bomColumns" row-key="materialNo" :pagination="false" size="small" bordered />
      </template>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getIssueOrderList, createIssueOrder, updateIssueOrder } from '@/api/modules/basic-data'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getBomList } from '@/api/modules/basic-data'

const query = reactive({ docNo: '', orderNo: '', status: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待领料', value: '待领料' },
  { label: '部分领料', value: '部分领料' }, { label: '已领料', value: '已领料' },
]
const warehouseOptions = [
  { label: '线边仓', value: '线边仓' }, { label: '原材料仓', value: '原材料仓' },
  { label: '半成品仓', value: '半成品仓' }, { label: '辅料仓', value: '辅料仓' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getIssueOrderList)

const showModal = ref(false)
const submitting = ref(false)
const formData = reactive({ orderNo: '', docNo: '', warehouse: '线边仓', receiver: '', remark: '' })
const bomItems = ref([])
const orderOptions = ref([])

const detailVisible = ref(false)
const detailData = ref(null)
const detailItems = ref([])

const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    pending: data.filter(d => d.status === '待领料').length,
    done: data.filter(d => d.status === '已领料').length,
    totalQty: data.reduce((sum, d) => sum + (d.qty || 0), 0),
  }
})

const totalIssueQty = computed(() => bomItems.value.reduce((s, i) => s + (i.issueQty || 0), 0))

const columns = [
  { title: '单据编号', dataIndex: 'docNo', width: 160 },
  { title: '工单号', dataIndex: 'orderNo', width: 160 },
  { title: '物料名称', dataIndex: 'materialName', width: 200, ellipsis: true },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '仓库', dataIndex: 'warehouse', width: 100 },
  { title: '领料人', dataIndex: 'receiver', width: 90 },
  { title: '领料时间', dataIndex: 'issueTime', width: 160 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

const bomColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 140 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '需用量', dataIndex: 'needQty', width: 80 },
  { title: '当前库存', dataIndex: 'stock', width: 80 },
  { title: '本次发料', dataIndex: 'issueQty', width: 100 },
]

function onAdd() {
  formData.orderNo = ''
  formData.docNo = 'ISS' + Date.now().toString().slice(-8)
  formData.receiver = ''
  formData.remark = ''
  bomItems.value = []
  showModal.value = true
}

function onOrderChange(orderNo) {
  const order = orderOptions.value.find(o => o.value === orderNo)?._raw
  if (!order) { bomItems.value = []; return }
  getBomList().then(res => {
    const boms = (res.records || []).filter(b => b.productNo === order.materialNo && b.items)
    const items = []
    boms.forEach(bom => {
      (bom.items || []).forEach(item => {
        items.push({
          materialNo: item.materialNo,
          materialName: item.materialName,
          needQty: item.qty * (order.qty || 1),
          stock: Math.floor(Math.random() * 500) + 100,
          issueQty: item.qty * (order.qty || 1),
        })
      })
    })
    bomItems.value = items
  })
}

async function onSubmit() {
  if (!formData.orderNo) { message.warning('请选择工单'); return }
  if (bomItems.value.length === 0) { message.warning('请选择有BOM的工单'); return }
  submitting.value = true
  try {
    const totalQty = bomItems.value.reduce((s, i) => s + (i.issueQty || 0), 0)
    const names = bomItems.value.map(i => i.materialName).join(',')
    await createIssueOrder({
      docNo: formData.docNo, orderNo: formData.orderNo,
      materialNo: bomItems.value[0].materialNo,
      materialName: names, warehouse: formData.warehouse,
      qty: totalQty, issueTime: '', receiver: formData.receiver,
      remark: formData.remark, status: '待领料',
    })
    message.success('领料单创建成功')
    showModal.value = false
    onRefresh()
  } catch { message.error('创建失败') } finally { submitting.value = false }
}

function onViewDetail(record) {
  detailData.value = record
  detailItems.value = [
    { materialNo: '330000025', materialName: '外壳筒身', needQty: 50, stock: 320, issueQty: 50 },
    { materialNo: '330000026', materialName: '内胆组件', needQty: 50, stock: 180, issueQty: 50 },
    { materialNo: '440000010', materialName: '压缩机', needQty: 50, stock: 85, issueQty: 50 },
    { materialNo: '550000003', materialName: '控制器主板', needQty: 50, stock: 60, issueQty: 50 },
  ]
  detailVisible.value = true
}

async function onConfirmIssue(record) {
  try {
    await updateIssueOrder(record.id, { status: '已领料', issueTime: new Date().toLocaleString() })
    message.success('领料确认成功')
    onRefresh()
  } catch { message.error('确认失败') }
}

onMounted(async () => {
  const [ppRes, asmRes] = await Promise.all([getPreProcessWorkOrderList(), getAssemblyWorkOrderList()])
  const list = [...(ppRes.records || []).map(r => ({ ...r, _type: '前工序' })),
    ...(asmRes.records || []).map(r => ({ ...r, _type: '总装' }))]
  orderOptions.value = list.map(r => ({ label: `${r.orderNo} - ${r.materialName}`, value: r.orderNo, _raw: r }))
})
onRefresh()
</script>
