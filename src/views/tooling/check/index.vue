<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具编号"><a-input v-model:value="query.code" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="结果"><a-select v-model:value="query.result" placeholder="全部" style="width:120px" :options="[{label:'全部',value:''},{label:'正常',value:'正常'},{label:'异常',value:'异常'}]" allow-clear /></a-form-item>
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
import { getToolingCheckList } from '@/api/modules/basic-data'
const query = reactive({ code: '', result: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getToolingCheckList)
const columns = [
  { title: '模具编号', dataIndex: 'toolingCode', width: 120 }, { title: '模具名称', dataIndex: 'toolingName', width: 160 },
  { title: '点检项目', dataIndex: 'project', width: 150 }, { title: '结果', dataIndex: 'result', width: 80 },
  { title: '点检人', dataIndex: 'checker', width: 90 }, { title: '点检时间', dataIndex: 'createTime', width: 170 },
]
onRefresh()
</script>