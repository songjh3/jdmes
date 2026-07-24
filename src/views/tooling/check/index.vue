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
    <a-modal v-model:open="detailVisible" title="模具点检详情" :footer="null" width="900">
      <template v-if="detailData">
        <a-descriptions :column="4" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="模具编号" :span="2">{{ detailData.toolingCode }}</a-descriptions-item>
          <a-descriptions-item label="模具名称" :span="2">{{ detailData.toolingName }}</a-descriptions-item>
        </a-descriptions>
        <table class="report-table">
          <thead>
            <tr>
              <th style="width:40px">序号</th>
              <th style="min-width:110px">检验项目</th>
              <th style="min-width:120px">检验标准</th>
              <th style="width:90px">检验结论</th>
              <th style="width:80px">检验人</th>
              <th style="width:150px">检验时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in detailData.items" :key="idx">
              <td style="text-align:center">{{ idx + 1 }}</td>
              <td>{{ item.project }}</td>
              <td style="font-size:12px">{{ item.standard }}</td>
              <td><a-tag :color="item.result === '正常' ? 'success' : 'error'">{{ item.result === '正常' ? 'PASS' : 'NG' }}</a-tag></td>
              <td>{{ item.checker }}</td>
              <td>{{ item.checkTime }}</td>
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
  { title: '模具编号', dataIndex: 'toolingCode', width: 120 },
  { title: '模具名称', dataIndex: 'toolingName', width: 160 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
function onView(record) { detailData.value = record; detailVisible.value = true }
onRefresh()
</script>
<style scoped>
.report-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 12px; border-radius: 6px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
.report-table th { background: #f0f5ff; color: #1a1a1a; font-weight: 600; padding: 8px 10px; border-bottom: 2px solid #d6e4ff; text-align: center; font-size: 12px; }
.report-table td { padding: 8px 10px; border-bottom: 1px solid #f0f0f0; text-align: center; color: #333; }
.report-table tbody tr:last-child td { border-bottom: none; }
.report-table tbody tr:hover td { background: #f5f5ff; }
</style>