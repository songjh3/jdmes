<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料"><a-input v-model:value="query.material" placeholder="请输入物料" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary">新增计划</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <StatusTag :status="record.status" />
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small">编辑</a-button>
              <a-popconfirm title="确认删除?" @confirm="onDelete(record)">
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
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
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getAssemblyPlanList } from '@/api/modules/production'
import { PLAN_STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ material: '', status: '' })
const statusOptions = PLAN_STATUS_OPTIONS

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAssemblyPlanList)

function onDelete(record) {
  const idx = tableData.value.findIndex(d => d.id === record.id)
  if (idx > -1) tableData.value.splice(idx, 1)
  message.success('删除成功')
}

const columns = [
  { title: '计划编号', dataIndex: 'planNo', width: 150 },
  { title: '物料号', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 200 },
  { title: '规格', dataIndex: 'spec', width: 200 },
  { title: '计划产量', dataIndex: 'planQty', width: 100 },
  { title: '未排产数量', dataIndex: 'remainQty', width: 110 },
  { title: '车间', dataIndex: 'workshop', width: 110 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

onRefresh()
</script>