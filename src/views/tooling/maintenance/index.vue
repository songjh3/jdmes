<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具编号"><a-input v-model:value="query.code" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="[{label:'全部',value:''},{label:'待执行',value:'待执行'},{label:'已完成',value:'已完成'}]" allow-clear /></a-form-item>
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
import { getToolingMaintList } from '@/api/modules/basic-data'
const query = reactive({ code: '', status: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getToolingMaintList)
const columns = [
  { title: '模具编号', dataIndex: 'toolingCode', width: 120 }, { title: '模具名称', dataIndex: 'toolingName', width: 160 },
  { title: '维保类型', dataIndex: 'maintType', width: 100 }, { title: '计划日期', dataIndex: 'planDate', width: 120 },
  { title: '维保内容', dataIndex: 'content', ellipsis: true }, { title: '状态', dataIndex: 'status', width: 80 },
]
onRefresh()
</script>