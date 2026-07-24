<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="送货单号"><a-input v-model:value="query.deliveryNo" placeholder="请输入送货单号" allow-clear /></a-form-item>
      <a-form-item label="供应商"><a-input v-model:value="query.supplier" placeholder="请输入供应商" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增入库单</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '已入库' ? 'success' : 'orange'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-button type="link" size="small" @click="onShowDetail(record)">详情</a-button>
            <a-button v-if="record.status !== '已入库'" type="link" size="small" style="color:#52c41a" @click="onConfirmReceive(record)">入库</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增/编辑入库单弹窗 -->
    <a-modal v-model:open="showModal" :title="editId ? '编辑入库单' : '新增入库单'" @ok="onSubmit" :confirm-loading="submitting" :width="900" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="8"><a-form-item label="送货单号" :rules="[{ required: true }]"><a-input v-model:value="formData.deliveryNo" /></a-form-item></a-col>
          <a-col :span="8"><a-form-item label="供应商" :rules="[{ required: true }]"><a-input v-model:value="formData.supplier" /></a-form-item></a-col>
          <a-col :span="8"><a-form-item label="收货仓库" :rules="[{ required: true }]"><a-select v-model:value="formData.warehouse" :options="whOptions.filter(o=>o.value)" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="计划时间"><a-date-picker v-model:value="formData.planTime" style="width: 100%" /></a-form-item>
        <a-divider>入库明细行</a-divider>
        <a-table :data-source="formData.items || []" :columns="itemColumns" row-key="rowNo" :pagination="false" size="small">
          <template #bodyCell="{ column, index }">
            <template v-if="column.dataIndex === 'rowNo'">{{ index + 1 }}</template>
            <template v-if="column.dataIndex === 'materialNo'"><a-input v-model:value="formData.items[index].materialNo" size="small" /></template>
            <template v-if="column.dataIndex === 'materialName'"><a-input v-model:value="formData.items[index].materialName" size="small" /></template>
            <template v-if="column.dataIndex === 'spec'"><a-input v-model:value="formData.items[index].spec" size="small" /></template>
            <template v-if="column.dataIndex === 'drawNo'"><a-input v-model:value="formData.items[index].drawNo" size="small" /></template>
            <template v-if="column.dataIndex === 'planQty'"><a-input-number v-model:value="formData.items[index].planQty" size="small" :min="1" style="width:80px" /></template>
            <template v-if="column.dataIndex === 'actualQty'"><a-input-number v-model:value="formData.items[index].actualQty" size="small" :min="0" style="width:80px" /></template>
            <template v-if="column.dataIndex === 'batchNo'"><a-input v-model:value="formData.items[index].batchNo" size="small" /></template>
            <template v-if="column.dataIndex === 'receiver'"><a-input v-model:value="formData.items[index].receiver" size="small" /></template>
            <template v-if="column.dataIndex === 'action'"><a-button type="link" danger size="small" @click="formData.items.splice(index, 1)">删除</a-button></template>
          </template>
        </a-table>
        <a-button type="dashed" block @click="addItem" style="margin-top:8px">+ 添加行</a-button>
      </a-form>
    </a-modal>

    <!-- 详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="入库单详情" :footer="null" :width="900" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="送货单号">{{ detailData.deliveryNo }}</a-descriptions-item>
          <a-descriptions-item label="供应商">{{ detailData.supplier }}</a-descriptions-item>
          <a-descriptions-item label="收货仓库">{{ detailData.warehouse }}</a-descriptions-item>
          <a-descriptions-item label="计划时间">{{ detailData.planTime }}</a-descriptions-item>
          <a-descriptions-item label="状态"><a-tag :color="detailData.status === '已入库' ? 'success' : 'orange'">{{ detailData.status }}</a-tag></a-descriptions-item>
          <a-descriptions-item label="单据编号">{{ detailData.docNo }}</a-descriptions-item>
        </a-descriptions>
        <a-table :data-source="detailData.items || []" :columns="detailItemColumns" row-key="rowNo" :pagination="false" size="small" />
      </template>
    </a-modal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { message, Modal } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getPurchaseOrderList, createPurchaseOrder, updatePurchaseOrder, confirmPurchaseOrder } from '@/api/modules/basic-data'
const query = reactive({ deliveryNo: '', supplier: '', status: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待入库', value: '待入库' }, { label: '已入库', value: '已入库' },
  { label: '部分入库', value: '部分入库' },
]
const whOptions = [
  { label: '全部', value: '' }, { label: '原材料仓', value: '原材料仓' },
  { label: '辅料仓', value: '辅料仓' }, { label: '半成品仓', value: '半成品仓' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getPurchaseOrderList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive<Object>({ items: [] })
const detailVisible = ref(false); const detailData = ref(null)

const columns = [
  { title: '单据编号', dataIndex: 'docNo', width: 150 }, { title: '送货单号', dataIndex: 'deliveryNo', width: 150 },
  { title: '供应商', dataIndex: 'supplier', width: 180 }, { title: '收货仓库', dataIndex: 'warehouse', width: 100 },
  { title: '计划时间', dataIndex: 'planTime', width: 170 }, { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]
const itemColumns = [
  { title: '行号', dataIndex: 'rowNo', width: 50 }, { title: '物料编码', dataIndex: 'materialNo', width: 130 },
  { title: '物料名称', dataIndex: 'materialName', width: 150 }, { title: '规格', dataIndex: 'spec', width: 130 },
  { title: '图号', dataIndex: 'drawNo', width: 100 }, { title: '计划数量', dataIndex: 'planQty', width: 80 },
  { title: '实收数量', dataIndex: 'actualQty', width: 80 }, { title: '批号', dataIndex: 'batchNo', width: 130 },
  { title: '收货人', dataIndex: 'receiver', width: 80 }, { title: '操作', dataIndex: 'action', width: 60 },
]
const detailItemColumns = itemColumns.slice(0, -1)

function addItem() {
  formData.items.push({ rowNo: formData.items.length + 1, materialNo: '', materialName: '', spec: '', drawNo: '', planQty: 1, actualQty: 0, batchNo: '', receiver: '', receiveTime: '' })
}
function onAdd() { editId.value = null; formData.deliveryNo = ''; formData.supplier = ''; formData.warehouse = ''; formData.planTime = ''; formData.items = []; addItem(); showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
function onShowDetail(record) { detailData.value = record; detailVisible.value = true }
async function onConfirmReceive(record) {
  Modal.confirm({
    title: '确认入库', content: `确定对 ${record.docNo} 执行确认入库吗？将更新库存和库存日志。`,
    onOk: async () => { await confirmPurchaseOrder(record.id); message.success('入库成功，库存已更新'); onRefresh() },
  })
}
async function onSubmit() {
  if (!formData.deliveryNo || !formData.supplier || !formData.warehouse) { message.warning('请填写主表信息'); return }
  submitting.value = true
  try {
    if (editId.value) await updatePurchaseOrder(editId.value, formData)
    else await createPurchaseOrder({ ...formData, docNo: `PO${String(Date.now()).slice(-8)}`, status: '待入库', createTime: new Date().toISOString().replace('T', ' ').substring(0, 19) })
    message.success('保存成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
onRefresh()
</script>