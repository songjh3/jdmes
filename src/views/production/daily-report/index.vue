<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="日期"><a-date-picker v-model:value="query.date" style="width: 160px" /></a-form-item>
      <a-form-item label="类型"><a-select v-model:value="query.type" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom: 16px">
        <a-col :span="6"><a-statistic title="计划产量" :value="summary.planQty" /></a-col>
        <a-col :span="6"><a-statistic title="实际产量" :value="summary.actualQty" /></a-col>
        <a-col :span="6"><a-statistic title="完成率" :value="summary.rate" suffix="%" /></a-col>
        <a-col :span="6"><a-statistic title="不良数" :value="summary.defectQty" /></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange" />
    </a-card>
  </div>
</template>
<script setup>
import { reactive, computed } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getDailyReportList } from '@/api/modules/production'
const query = reactive({ date: '', type: '' })
const typeOptions = [{ label: '全部', value: '' }, { label: '前工序', value: '前工序' }, { label: '总装', value: '总装' }]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getDailyReportList)
const columns = [
  { title: '日期', dataIndex: 'date', width: 120 }, { title: '工单号', dataIndex: 'orderNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 }, { title: '计划数量', dataIndex: 'planQty', width: 100 },
  { title: '实际产量', dataIndex: 'actualQty', width: 100 }, { title: '不良数', dataIndex: 'defectQty', width: 80 },
  { title: '完成率', dataIndex: 'rate', width: 80 }, { title: '类型', dataIndex: 'type', width: 80 },
]
const summary = computed(() => {
  const list = tableData.value
  const planQty = list.reduce((s, r) => s + (r.planQty || 0), 0)
  const actualQty = list.reduce((s, r) => s + (r.actualQty || 0), 0)
  const defectQty = list.reduce((s, r) => s + (r.defectQty || 0), 0)
  return { planQty, actualQty, rate: planQty ? Math.round(actualQty / planQty * 1000) / 10 : 0, defectQty }
})
onRefresh()
</script>
