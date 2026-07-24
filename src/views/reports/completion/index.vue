<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="类型"><a-select v-model:value="query.type" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="计划总数" :value="summary.planTotal" /></a-col>
        <a-col :span="6"><a-statistic title="完工总数" :value="summary.completed" /></a-col>
        <a-col :span="6"><a-statistic title="完工率" :value="summary.rate" suffix="%" /></a-col>
        <a-col :span="6"><a-statistic title="在制数" :value="summary.inProgress" /></a-col>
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
import { getReportCompletionList } from '@/api/modules/basic-data'
const query = reactive({ type: '' })
const typeOptions = [{ label: '全部', value: '' }, { label: '前工序', value: '前工序' }, { label: '总装', value: '总装' }]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getReportCompletionList)
const summary = computed(() => {
  const list = tableData.value
  const planTotal = list.length
  const completed = list.filter(r => r.status === '已完工').length
  const inProgress = list.filter(r => r.status === '生产中').length
  return { planTotal, completed, rate: planTotal ? Math.round(completed / planTotal * 1000) / 10 : 0, inProgress }
})
const columns = [
  { title: '工单号', dataIndex: 'orderNo', width: 150 }, { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '计划数量', dataIndex: 'planQty', width: 90 }, { title: '完工数量', dataIndex: 'completedQty', width: 90 },
  { title: '完成率', dataIndex: 'rate', width: 80 },
  { title: '类型', dataIndex: 'type', width: 80 }, { title: '状态', dataIndex: 'status', width: 80 },
]
onRefresh()
</script>
