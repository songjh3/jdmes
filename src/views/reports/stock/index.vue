<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="月份"><a-date-picker v-model:value="query.month" picker="month" style="width: 140px" /></a-form-item>
      <a-form-item label="仓库"><a-select v-model:value="query.warehouse" placeholder="全部" style="width: 120px" :options="whOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="期初库存" :value="summary.begin" /></a-col>
        <a-col :span="6"><a-statistic title="本期入库" :value="summary.inbound" /></a-col>
        <a-col :span="6"><a-statistic title="本期出库" :value="summary.outbound" /></a-col>
        <a-col :span="6"><a-statistic title="期末库存" :value="summary.end" /></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange" />
    </a-card>
  </div>
</template>
<script setup >
import { reactive } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getReportStockList } from '@/api/modules/basic-data'
const query = reactive({ month: '', warehouse: '' })
const whOptions = [
  { label: '全部', value: '' }, { label: '原材料仓', value: '原材料仓' },
  { label: '半成品仓', value: '半成品仓' }, { label: '成品仓', value: '成品仓' },
  { label: '辅料仓', value: '辅料仓' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getReportStockList)
const summary = { begin: 12500, inbound: 3800, outbound: 3200, end: 13100 }
const columns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 150 }, { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '仓库', dataIndex: 'warehouse', width: 100 }, { title: '期初库存', dataIndex: 'beginQty', width: 90 },
  { title: '本期入库', dataIndex: 'inQty', width: 90 }, { title: '本期出库', dataIndex: 'outQty', width: 90 },
  { title: '期末库存', dataIndex: 'endQty', width: 90 }, { title: '周转次数', dataIndex: 'turnover', width: 90 },
]
onRefresh()
</script>