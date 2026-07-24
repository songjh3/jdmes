<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="条码"><a-input v-model:value="query.barcode" placeholder="请输入条码" allow-clear /></a-form-item>
      <a-form-item label="工单号"><a-input v-model:value="query.workOrder" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="物料"><a-input v-model:value="query.material" placeholder="请输入物料" allow-clear /></a-form-item>
      <template #actions>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'">
            <StatusTag :status="record.status" />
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
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getAssemblyRecordList } from '@/api/modules/production'
import { PLAN_STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ barcode: '', workOrder: '', material: '' })

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAssemblyRecordList)

const columns = [
  { title: '条码', dataIndex: 'barcode', width: 180 },
  { title: '工单号', dataIndex: 'workOrder', width: 150 },
  { title: '物料编码', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 200 },
  { title: '工站', dataIndex: 'workstation', width: 120 },
  { title: '工序', dataIndex: 'process', width: 120 },
  { title: '操作人', dataIndex: 'operator', width: 100 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '过站时间', dataIndex: 'passTime', width: 170 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
]

onRefresh()
</script>