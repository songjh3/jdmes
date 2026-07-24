<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="调拨单号"><a-input v-model:value="query.docNo" placeholder="请输入" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增调拨</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status==='已完成'?'success':'warning'">{{ record.status }}</a-tag></template>
        </template>
      </AppTable>
    </a-card>
  </div>
</template>
<script setup>
import { reactive } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getTransferOrderList } from '@/api/modules/basic-data'
const query = reactive({ docNo: '', materialName: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getTransferOrderList)
const columns = [
  { title: '调拨单号', dataIndex: 'docNo', width: 150 }, { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '数量', dataIndex: 'qty', width: 70 }, { title: '源仓库', dataIndex: 'fromWarehouse', width: 100 },
  { title: '目标仓库', dataIndex: 'toWarehouse', width: 100 }, { title: '操作人', dataIndex: 'operator', width: 90 },
  { title: '调拨时间', dataIndex: 'transferTime', width: 160 }, { title: '状态', dataIndex: 'status', width: 80 },
]
onRefresh()
</script>
