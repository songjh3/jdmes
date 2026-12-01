<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料编码"><a-input v-model:value="query.materialNo" placeholder="请输入物料编码" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入物料名称" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 110px" :options="statusFilterOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="物料数" :value="summary.total" /></a-col>
        <a-col :span="6"><a-statistic title="正常" :value="summary.normal" /></a-col>
        <a-col :span="6"><a-statistic title="关注(30-90天)" :value="summary.watch" /></a-col>
        <a-col :span="6"><a-statistic title="呆滞(>90天)" :value="summary.dead" /><a-tag v-if="summary.dead > 0" color="error" style="margin-top:4px">呆滞库存 {{ summary.deadQty }} 件</a-tag></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'agingDays'"><a-tag :color="record.agingDays > 90 ? 'red' : (record.agingDays >= 30 ? 'orange' : 'green')">{{ record.agingDays }} 天</a-tag></template>
          <template v-if="column.dataIndex === 'status'"><a-tag :color="statusColor(record.status)">{{ record.status }}</a-tag></template>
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
import { getInventoryAgingList } from '@/api/modules/basic-data'

const router = useRouter()
const query = reactive({ materialNo: '', materialName: '', status: '' })
const statusFilterOptions = [
  { label: '全部', value: '' }, { label: '正常', value: '正常' },
  { label: '关注', value: '关注' }, { label: '呆滞', value: '呆滞' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getInventoryAgingList)

const summary = computed(() => {
  const data = tableData.value
  return {
    total: data.length,
    normal: data.filter(d => d.status === '正常').length,
    watch: data.filter(d => d.status === '关注').length,
    dead: data.filter(d => d.status === '呆滞').length,
    deadQty: data.filter(d => d.status === '呆滞').reduce((s, d) => s + (d.stock || 0), 0),
  }
})

const columns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 170 },
  { title: '物料分类', dataIndex: 'category', width: 90 },
  { title: '库存数量', dataIndex: 'stock', width: 90 },
  { title: '最近入库日期', dataIndex: 'lastInboundDate', width: 130 },
  { title: '库龄', dataIndex: 'agingDays', width: 100 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

function statusColor(status) {
  return { '正常': 'green', '关注': 'orange', '呆滞': 'red' }[status] || 'default'
}

function onShowLog(record) { router.push({ path: '/inventory/log', query: { materialNo: record.materialNo } }) }

onRefresh()
</script>
