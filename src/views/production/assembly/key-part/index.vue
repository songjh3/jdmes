<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="工单号"><a-input v-model:value="query.workOrder" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="关键件编码"><a-input v-model:value="query.partNo" placeholder="请输入关键件编码" allow-clear /></a-form-item>
      <a-form-item label="关键件名称"><a-input v-model:value="query.partName" placeholder="请输入关键件名称" allow-clear /></a-form-item>
      <template #actions>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <a-tag :color="record.status === '已绑定' ? 'success' : 'default'">{{ record.status }}</a-tag>
          </template>
        </template>
      </AppTable>
    </a-card>
  </div>
</template>

<script setup >
import { reactive } from 'vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getAssemblyKeyPartList } from '@/api/modules/production'

const query = reactive({ workOrder: '', partNo: '', partName: '' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAssemblyKeyPartList)

const columns = [
  { title: '工单号', dataIndex: 'workOrder', width: 150 },
  { title: '产品编码', dataIndex: 'productNo', width: 150 },
  { title: '产品名称', dataIndex: 'productName', width: 260 },
  { title: '关键件编码', dataIndex: 'partNo', width: 150 },
  { title: '关键件名称', dataIndex: 'partName', width: 220 },
  { title: '关键件批次号', dataIndex: 'batchNo', width: 150 },
  { title: '绑定时间', dataIndex: 'bindTime', width: 170 },
  { title: '操作人', dataIndex: 'operator', width: 100 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
]

onRefresh()
</script>