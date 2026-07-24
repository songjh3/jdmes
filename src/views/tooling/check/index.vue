<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具编号"><a-input v-model:value="query.code" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="结果"><a-select v-model:value="query.result" placeholder="全部" style="width:120px" :options="[{label:'全部',value:''},{label:'正常',value:'正常'},{label:'异常',value:'异常'}]" allow-clear /></a-form-item>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'action'">
            <a-button type="link" size="small" @click="onView(record)">查看</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 模具点检详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="模具点检详情" :footer="null" width="700">
      <template v-if="detailData">
        <table class="report-table">
          <thead>
            <tr>
              <th style="width:100px">模具编号</th>
              <th style="width:140px">模具名称</th>
              <th style="width:120px">点检项目</th>
              <th style="width:70px">结果</th>
              <th style="width:70px">点检人</th>
              <th>点检时间</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ detailData.toolingCode }}</td>
              <td>{{ detailData.toolingName }}</td>
              <td>{{ detailData.project }}</td>
              <td><a-tag :color="detailData.result === '正常' ? 'success' : 'error'">{{ detailData.result }}</a-tag></td>
              <td>{{ detailData.checker }}</td>
              <td>{{ detailData.createTime }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </a-modal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getToolingCheckList } from '@/api/modules/basic-data'
const query = reactive({ code: '', result: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getToolingCheckList)
const detailVisible = ref(false)
const detailData = ref(null)
const columns = [
  { title: '模具编号', dataIndex: 'toolingCode', width: 120 }, { title: '模具名称', dataIndex: 'toolingName', width: 160 },
  { title: '点检项目', dataIndex: 'project', width: 150 }, { title: '结果', dataIndex: 'result', width: 80 },
  { title: '点检人', dataIndex: 'checker', width: 90 }, { title: '点检时间', dataIndex: 'createTime', width: 170 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
function onView(record) { detailData.value = record; detailVisible.value = true }
onRefresh()
</script>