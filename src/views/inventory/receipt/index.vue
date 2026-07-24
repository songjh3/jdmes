<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="单据编号"><a-input v-model:value="query.docNo" placeholder="请输入" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增入库</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status==='已入库'?'success':'warning'">{{ record.status }}</a-tag></template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showModal" title="新增完工入库" @ok="onSubmit" :confirm-loading="submitting" width="500">
      <a-form layout="vertical">
        <a-form-item label="工单号"><a-input v-model:value="formData.orderNo" placeholder="请输入工单号" /></a-form-item>
        <a-form-item label="物料名称"><a-input v-model:value="formData.materialName" placeholder="请输入物料名称" /></a-form-item>
        <a-form-item label="入库数量"><a-input-number v-model:value="formData.qty" :min="1" style="width:100%" /></a-form-item>
        <a-form-item label="仓库"><a-select v-model:value="formData.warehouse" :options="warehouseOptions" placeholder="请选择" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getReceiptOrderList, createReceiptOrder } from '@/api/modules/basic-data'
const query = reactive({ docNo: '', materialName: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getReceiptOrderList)
const showModal = ref(false); const submitting = ref(false)
const formData = reactive({ orderNo: '', materialName: '', materialNo: '', qty: 1, warehouse: '成品仓' })
const warehouseOptions = [{label:'成品仓',value:'成品仓'},{label:'半成品仓',value:'半成品仓'},{label:'线边仓',value:'线边仓'}]
const columns = [
  { title: '单据编号', dataIndex: 'docNo', width: 150 }, { title: '工单号', dataIndex: 'orderNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 }, { title: '数量', dataIndex: 'qty', width: 70 },
  { title: '仓库', dataIndex: 'warehouse', width: 100 }, { title: '检验员', dataIndex: 'inspector', width: 90 },
  { title: '入库时间', dataIndex: 'receiptTime', width: 160 }, { title: '状态', dataIndex: 'status', width: 80 },
]
function onAdd() {
  Object.assign(formData, { orderNo: '', materialName: '', materialNo: '', qty: 1, warehouse: '成品仓' })
  showModal.value = true
}
async function onSubmit() {
  if (!formData.orderNo) { message.warning('请输入工单号'); return }
  submitting.value = true
  try {
    await createReceiptOrder({
      docNo: 'RCP' + Date.now().toString().slice(-8), ...formData,
      receiptTime: '', inspector: '', status: '待入库',
    })
    message.success('入库单创建成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
onRefresh()
</script>
