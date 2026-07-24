<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="盘点单号"><a-input v-model:value="query.docNo" placeholder="请输入" allow-clear /></a-form-item>
      <a-form-item label="仓库"><a-input v-model:value="query.warehouse" placeholder="请输入" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增盘点</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status==='已完成'?'success':'warning'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'diffCount'"><span :style="{color:record.diffCount>0?'#ff4d4f':'#52c41a',fontWeight:600}">{{ record.diffCount }}</span></template>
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
import { getCheckOrderList } from '@/api/modules/basic-data'
const query = reactive({ docNo: '', warehouse: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getCheckOrderList)
const columns = [
  { title: '盘点单号', dataIndex: 'docNo', width: 150 }, { title: '仓库', dataIndex: 'warehouse', width: 120 },
  { title: '盘点人', dataIndex: 'checker', width: 90 }, { title: '盘点时间', dataIndex: 'checkTime', width: 160 },
  { title: '差异笔数', dataIndex: 'diffCount', width: 90 }, { title: '状态', dataIndex: 'status', width: 80 },
]
onRefresh()
</script>
