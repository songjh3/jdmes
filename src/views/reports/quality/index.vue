<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="月份"><a-date-picker v-model:value="query.month" picker="month" style="width: 140px" /></a-form-item>
      <a-form-item label="检验类型"><a-select v-model:value="query.checkType" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="检验总数" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="合格数" :value="summary.pass" /></a-col>
        <a-col :span="6"><a-statistic title="不合格数" :value="summary.fail" /></a-col>
        <a-col :span="6"><a-statistic title="合格率" :value="summary.rate" suffix="%" /></a-col>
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
import { getReportQualityList } from '@/api/modules/basic-data'
const query = reactive({ month: '', checkType: '' })
const typeOptions = [{ label: '全部', value: '' }, { label: '来料检验', value: 'incoming' }, { label: '过程检验', value: 'process' }, { label: 'OQC', value: 'oqc' }]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getReportQualityList)
const summary = { total: 320, pass: 298, fail: 22, rate: 93.1 }
const columns = [
  { title: '月份', dataIndex: 'month', width: 100 }, { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '检验类型', dataIndex: 'checkType', width: 100 }, { title: '检验总数', dataIndex: 'total', width: 90 },
  { title: '合格数', dataIndex: 'pass', width: 80 }, { title: '不合格数', dataIndex: 'fail', width: 80 },
  { title: '合格率', dataIndex: 'rate', width: 80 }, { title: '主要缺陷', dataIndex: 'defectDesc', ellipsis: true },
]
onRefresh()
</script>