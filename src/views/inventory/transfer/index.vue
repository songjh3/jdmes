<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="调拨单号"><a-input v-model:value="query.docNo" placeholder="请输入调拨单号" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增调拨</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="总调拨单" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="待调拨" :value="summary.pending" :value-style="{ color: '#faad14' }" /></a-col>
        <a-col :span="6"><a-statistic title="已完成" :value="summary.done" :value-style="{ color: '#52c41a' }" /></a-col>
        <a-col :span="6"><a-statistic title="调拨中" :value="summary.transferring" :value-style="{ color: '#1890ff' }" /></a-col>
      </a-row>

      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <a-tag :color="record.status === '已完成' ? 'success' : record.status === '调拨中' ? 'processing' : 'warning'">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onViewDetail(record)">详情</a-button>
              <a-button v-if="record.status === '待调拨'" type="link" size="small" style="color:#1890ff" @click="onStartTransfer(record)">开始调拨</a-button>
              <a-button v-if="record.status === '调拨中'" type="link" size="small" style="color:#52c41a" @click="onCompleteTransfer(record)">确认完成</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增调拨弹窗 -->
    <a-modal v-model:open="showModal" title="新增库存调拨" @ok="onSubmit" :confirm-loading="submitting" width="700" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="调拨单号"><a-input v-model:value="formData.docNo" disabled /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="调拨类型"><a-select v-model:value="formData.transferType" :options="transferTypeOptions" placeholder="请选择" /></a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="源仓库" :rules="[{ required: true }]">
              <a-select v-model:value="formData.fromWarehouse" :options="warehouseOptions.filter(o => o.value)" placeholder="请选择源仓库" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="目标仓库" :rules="[{ required: true }]">
              <a-select v-model:value="formData.toWarehouse" :options="warehouseOptions.filter(o => o.value)" placeholder="请选择目标仓库" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-divider>调拨物料明细</a-divider>
        <a-table :data-source="transferItems" :columns="itemColumns" row-key="materialNo" :pagination="false" size="small" bordered>
          <template #bodyCell="{ column, record, index }">
            <template v-if="column.dataIndex === 'materialNo'">
              <a-select v-model:value="record.materialNo" placeholder="选择物料" :options="materialOptions" show-search option-filter-prop="label" style="width:140px" size="small" @change="(v) => onMaterialSelect(v, index)" />
            </template>
            <template v-if="column.dataIndex === 'qty'">
              <a-input-number v-model:value="record.qty" :min="1" style="width:70px" size="small" />
            </template>
            <template v-if="column.dataIndex === 'action'">
              <a-button type="link" danger size="small" @click="transferItems.splice(index, 1)">删除</a-button>
            </template>
          </template>
        </a-table>
        <a-button type="dashed" block @click="addTransferItem" style="margin-top:8px">+ 添加物料</a-button>

        <a-row :gutter="16" style="margin-top:16px">
          <a-col :span="12">
            <a-form-item label="调拨原因"><a-select v-model:value="formData.reason" :options="reasonOptions" placeholder="请选择" /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="操作人"><a-input v-model:value="formData.operator" placeholder="请输入操作人" /></a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入备注" /></a-form-item>
      </a-form>
    </a-modal>

    <!-- 调拨详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="调拨单详情" :footer="null" width="800">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="调拨单号">{{ detailData.docNo }}</a-descriptions-item>
          <a-descriptions-item label="调拨类型">{{ detailData.transferType || '库内调拨' }}</a-descriptions-item>
          <a-descriptions-item label="状态"><a-tag :color="detailData.status === '已完成' ? 'success' : 'warning'">{{ detailData.status }}</a-tag></a-descriptions-item>
          <a-descriptions-item label="源仓库">{{ detailData.fromWarehouse }}</a-descriptions-item>
          <a-descriptions-item label="目标仓库">{{ detailData.toWarehouse }}</a-descriptions-item>
          <a-descriptions-item label="调拨原因">{{ detailData.reason || '-' }}</a-descriptions-item>
          <a-descriptions-item label="操作人">{{ detailData.operator || '-' }}</a-descriptions-item>
          <a-descriptions-item label="调拨时间">{{ detailData.transferTime || '-' }}</a-descriptions-item>
          <a-descriptions-item label="备注">{{ detailData.remark || '-' }}</a-descriptions-item>
        </a-descriptions>
        <a-divider>调拨明细</a-divider>
        <a-table :data-source="detailItems" :columns="itemColumns.filter(c => c.dataIndex !== 'action')" row-key="materialNo" :pagination="false" size="small" bordered />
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
import { getTransferOrderList, createTransferOrder, updateTransferOrder } from '@/api/modules/basic-data'

const query = reactive({ docNo: '', materialName: '', status: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待调拨', value: '待调拨' },
  { label: '调拨中', value: '调拨中' }, { label: '已完成', value: '已完成' },
]
const warehouseOptions = [
  { label: '全部', value: '' }, { label: '原材料仓', value: '原材料仓' },
  { label: '半成品仓', value: '半成品仓' }, { label: '成品仓', value: '成品仓' },
  { label: '辅料仓', value: '辅料仓' }, { label: '线边仓', value: '线边仓' },
]
const transferTypeOptions = [
  { label: '库内调拨', value: '库内调拨' }, { label: '生产领料', value: '生产领料' },
  { label: '销售出库', value: '销售出库' }, { label: '退货入库', value: '退货入库' },
]
const reasonOptions = [
  { label: '生产需求', value: '生产需求' }, { label: '库存调整', value: '库存调整' },
  { label: '物料转移', value: '物料转移' }, { label: '盘点调账', value: '盘点调账' },
]
const materialOptions = [
  { label: '外壳筒身', value: '330000025' }, { label: '内胆组件', value: '330000026' },
  { label: '压缩机', value: '440000010' }, { label: '控制器主板', value: '550000003' },
  { label: '铜管组件', value: '660000008' }, { label: '保温棉', value: '770000012' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getTransferOrderList)

const showModal = ref(false)
const submitting = ref(false)
const formData = reactive({ docNo: '', fromWarehouse: '', toWarehouse: '', transferType: '库内调拨', reason: '', operator: '', remark: '' })
const transferItems = ref([])

const detailVisible = ref(false)
const detailData = ref(null)
const detailItems = ref([])

const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    pending: data.filter(d => d.status === '待调拨').length,
    done: data.filter(d => d.status === '已完成').length,
    transferring: data.filter(d => d.status === '调拨中').length,
  }
})

const columns = [
  { title: '调拨单号', dataIndex: 'docNo', width: 160 },
  { title: '物料名称', dataIndex: 'materialName', width: 180, ellipsis: true },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '源仓库', dataIndex: 'fromWarehouse', width: 100 },
  { title: '目标仓库', dataIndex: 'toWarehouse', width: 100 },
  { title: '调拨原因', dataIndex: 'reason', width: 100 },
  { title: '操作人', dataIndex: 'operator', width: 90 },
  { title: '调拨时间', dataIndex: 'transferTime', width: 160 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 150, fixed: 'right' },
]

const itemColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '当前库存', dataIndex: 'stock', width: 90 },
  { title: '调拨数量', dataIndex: 'qty', width: 100 },
  { title: '操作', dataIndex: 'action', width: 60 },
]

function onAdd() {
  formData.docNo = 'TRF' + Date.now().toString().slice(-8)
  formData.fromWarehouse = ''
  formData.toWarehouse = ''
  formData.transferType = '库内调拨'
  formData.reason = ''
  formData.operator = ''
  formData.remark = ''
  transferItems.value = [{ materialNo: '', materialName: '', stock: 0, qty: 1 }]
  showModal.value = true
}

function addTransferItem() {
  transferItems.value.push({ materialNo: '', materialName: '', stock: 0, qty: 1 })
}

function onMaterialSelect(materialNo, index) {
  const material = materialOptions.find(m => m.value === materialNo)
  if (material) {
    transferItems.value[index].materialName = material.label
    transferItems.value[index].stock = Math.floor(Math.random() * 300) + 50
  }
}

async function onSubmit() {
  if (!formData.fromWarehouse) { message.warning('请选择源仓库'); return }
  if (!formData.toWarehouse) { message.warning('请选择目标仓库'); return }
  if (formData.fromWarehouse === formData.toWarehouse) { message.warning('源仓库和目标仓库不能相同'); return }
  const validItems = transferItems.value.filter(i => i.materialNo)
  if (validItems.length === 0) { message.warning('请至少添加一种物料'); return }
  submitting.value = true
  try {
    const totalQty = validItems.reduce((s, i) => s + (i.qty || 0), 0)
    const names = validItems.map(i => i.materialName).join(',')
    await createTransferOrder({
      ...formData,
      materialNo: validItems[0].materialNo,
      materialName: names, qty: totalQty,
      transferTime: '', status: '待调拨',
    })
    message.success('调拨单创建成功')
    showModal.value = false
    onRefresh()
  } catch { message.error('创建失败') } finally { submitting.value = false }
}

function onViewDetail(record) {
  detailData.value = record
  detailItems.value = [
    { materialNo: '330000025', materialName: '外壳筒身', stock: 320, qty: 50 },
    { materialNo: '440000010', materialName: '压缩机', stock: 85, qty: 30 },
  ]
  detailVisible.value = true
}

async function onStartTransfer(record) {
  try {
    await updateTransferOrder(record.id, { status: '调拨中' })
    message.success('调拨已开始')
    onRefresh()
  } catch { message.error('操作失败') }
}

async function onCompleteTransfer(record) {
  try {
    await updateTransferOrder(record.id, { status: '已完成', transferTime: new Date().toLocaleString() })
    message.success('调拨已完成')
    onRefresh()
  } catch { message.error('操作失败') }
}

onRefresh()
</script>
