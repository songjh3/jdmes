<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料编码"><a-input v-model:value="query.materialNo" placeholder="请输入物料编码" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="物料种类数" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="库存总量(件)" :value="summary.totalQty" /></a-col>
        <a-col :span="6"><a-statistic title="低于安全库存" :value="summary.alertCount" /><a-tag v-if="summary.alertCount > 0" color="warning" style="margin-top:4px">需补货</a-tag></a-col>
        <a-col :span="6"><a-statistic title="覆盖库位" :value="summary.locCount" /></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'stock'"><a-tag :color="record.stock <= record.safeStock ? 'orange' : 'green'">{{ record.stock }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'"><a-button type="link" size="small" @click="onShowLog(record)">日志</a-button></template>
        </template>
      </AppTable>
    </a-card>
  </div>
</template>
<script setup >
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getInventorySummaryList } from '@/api/modules/basic-data'

const router = useRouter()
const query = reactive({ materialNo: '', materialName: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getInventorySummaryList)
const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    totalQty: data.reduce((sum, d) => sum + (d.stock || 0), 0),
    alertCount: data.filter(d => d.stock <= d.safeStock).length,
    locCount: data.reduce((sum, d) => sum + (d.locationCount || 0), 0),
  }
})
const columns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 160 }, { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '物料分类', dataIndex: 'category', width: 90 }, { title: '规格', dataIndex: 'spec', width: 180 },
  { title: '库存总量', dataIndex: 'stock', width: 100 }, { title: '安全库存', dataIndex: 'safeStock', width: 90 },
  { title: '单位', dataIndex: 'unit', width: 60 }, { title: '库位数', dataIndex: 'locationCount', width: 80 },
  { title: '批次数', dataIndex: 'batchCount', width: 80 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
function onShowLog(record) { router.push({ path: '/inventory/log', query: { materialNo: record.materialNo } }) }
onRefresh()
</script>
