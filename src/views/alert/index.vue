<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="预警类型"><a-select v-model:value="query.type" placeholder="全部" style="width:120px" :options="typeOptions" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <a-row :gutter="16" style="margin-bottom:16px">
        <a-col :span="6"><a-statistic title="库存预警" :value="summary.stock" :value-style="{color:summary.stock>0?'#faad14':''}"/></a-col>
        <a-col :span="6"><a-statistic title="检验超时" :value="summary.inspect" :value-style="{color:summary.inspect>0?'#faad14':''}"/></a-col>
        <a-col :span="6"><a-statistic title="保养到期" :value="summary.maintain" :value-style="{color:summary.maintain>0?'#faad14':''}"/></a-col>
        <a-col :span="6"><a-statistic title="安灯未处理" :value="summary.andon" :value-style="{color:summary.andon>0?'#ff4d4f':''}"/></a-col>
      </a-row>
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'type'"><a-tag :color="record.type==='库存'?'orange':record.type==='检验'?'blue':record.type==='保养'?'purple':'red'">{{ record.type }}</a-tag></template>
          <template v-if="column.dataIndex === 'level'"><a-tag :color="record.level==='紧急'?'red':'orange'">{{ record.level }}</a-tag></template>
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status==='已处理'?'success':'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-button v-if="record.status==='未处理'" type="link" size="small" @click="onHandle(record)">处理</a-button>
            <span v-else style="color:#999;font-size:12px">已处理</span>
          </template>
        </template>
      </AppTable>
    </a-card>
  </div>
</template>
<script setup >
import { reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getAlertList, handleAlert } from '@/api/modules/basic-data'
const query = reactive({ type: '', status: '' })
const typeOptions = [{ label: '全部', value: '' }, { label: '库存', value: '库存' }, { label: '检验', value: '检验' }, { label: '保养', value: '保养' }, { label: '安灯', value: '安灯' }]
const statusOptions = [{ label: '全部', value: '' }, { label: '未处理', value: '未处理' }, { label: '已处理', value: '已处理' }]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAlertList)
const summary = { stock: 3, inspect: 2, maintain: 1, andon: 4 }
const columns = [
  { title: '预警类型', dataIndex: 'type', width: 80 }, { title: '级别', dataIndex: 'level', width: 60 },
  { title: '标题', dataIndex: 'title', width: 200 }, { title: '内容', dataIndex: 'content', ellipsis: true },
  { title: '产生时间', dataIndex: 'createTime', width: 170 }, { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
async function onHandle(record) {
  await handleAlert(record.id)
  message.success('已处理')
  onRefresh()
}
onRefresh()
</script>