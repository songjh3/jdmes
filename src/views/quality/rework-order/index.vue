<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="返工单号"><a-input v-model:value="query.reworkOrderNo" placeholder="请输入返工单号" allow-clear /></a-form-item>
      <a-form-item label="原始工单"><a-input v-model:value="query.originalOrderNo" placeholder="请输入原始工单号" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '已完工' ? 'success' : record.status === '生产中' ? 'processing' : 'orange'">{{ record.status }}</a-tag></template>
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
import { getReworkOrderList } from '@/api/modules/production'

const query = reactive({ reworkOrderNo: '', originalOrderNo: '', status: '' })
const statusOptions = [
  { label: '全部', value: '' }, { label: '待派工', value: '待派工' },
  { label: '生产中', value: '生产中' }, { label: '已完工', value: '已完工' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getReworkOrderList)
const columns = [
  { title: '返工单号', dataIndex: 'reworkOrderNo', width: 150 },
  { title: '原始工单', dataIndex: 'originalOrderNo', width: 150 },
  { title: 'NCR编号', dataIndex: 'ncrNo', width: 140 },
  { title: '物料编码', dataIndex: 'materialNo', width: 140 },
  { title: '物料名称', dataIndex: 'materialName', width: 160 },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: '创建时间', dataIndex: 'createTime', width: 170 },
]
onRefresh()
</script>
