<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="工单号"><a-input v-model:value="query.workOrder" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="原关键件编码"><a-input v-model:value="query.oldPartNo" placeholder="请输入原关键件编码" allow-clear /></a-form-item>
      <a-form-item label="新关键件编码"><a-input v-model:value="query.newPartNo" placeholder="请输入新关键件编码" allow-clear /></a-form-item>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange" />
    </a-card>
  </div>
</template>

<script setup >
import { reactive } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getAssemblyKeyPartReplaceList } from '@/api/modules/production'

const query = reactive({ workOrder: '', oldPartNo: '', newPartNo: '' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAssemblyKeyPartReplaceList)

const columns = [
  { title: '工单号', dataIndex: 'workOrder', width: 110 },
  { title: '产品编码', dataIndex: 'productNo', width: 150 },
  { title: '产品名称', dataIndex: 'productName', width: 220 },
  { title: '原关键件编码', dataIndex: 'oldPartNo', width: 150 },
  { title: '原关键件名称', dataIndex: 'oldPartName', width: 180 },
  { title: '新关键件编码', dataIndex: 'newPartNo', width: 150 },
  { title: '新关键件名称', dataIndex: 'newPartName', width: 180 },
  { title: '替换原因', dataIndex: 'reason', width: 150 },
  { title: '替换时间', dataIndex: 'replaceTime', width: 170 },
  { title: '操作人', dataIndex: 'operator', width: 100 },
]

onRefresh()
</script>