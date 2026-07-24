<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="物料编码"><a-input v-model:value="query.materialNo" placeholder="请输入物料编码" allow-clear /></a-form-item>
      <a-form-item label="单据类型"><a-select v-model:value="query.bizType" placeholder="全部" style="width: 140px" :options="bizTypeOptions" allow-clear /></a-form-item>
      <a-form-item label="仓库"><a-select v-model:value="query.warehouse" placeholder="全部" style="width: 120px" :options="whOptions" allow-clear /></a-form-item>
      <template #actions><a-button>导出Excel</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'qty'"><span :style="{color: record.qty > 0 ? '#52c41a' : '#ff4d4f', fontWeight: 600}">{{ record.qty > 0 ? `+${record.qty}` : record.qty }}</span></template>
          <template v-if="column.dataIndex === 'bizType'"><a-tag :color="record.bizType === '完工入库' ? 'success' : record.bizType === '工单领用' ? 'blue' : record.bizType === '销售出库' ? 'orange' : 'default'">{{ record.bizType }}</a-tag></template>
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
import { getInventoryLogList } from '@/api/modules/basic-data'
const query = reactive({ materialNo: '', bizType: '', warehouse: '' })
const bizTypeOptions = [
  { label: '全部', value: '' }, { label: '完工入库', value: '完工入库' },
  { label: '工单领用', value: '工单领用' }, { label: '采购入库', value: '采购入库' },
  { label: '销售出库', value: '销售出库' }, { label: '盘点调整', value: '盘点调整' },
  { label: '返工领用', value: '返工领用' }, { label: '报废出库', value: '报废出库' },
]
const whOptions = [
  { label: '全部', value: '' }, { label: '原材料仓', value: '原材料仓' },
  { label: '半成品仓', value: '半成品仓' }, { label: '成品仓', value: '成品仓' },
  { label: '辅料仓', value: '辅料仓' },
]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getInventoryLogList)
const columns = [
  { title: '时间', dataIndex: 'createTime', width: 170 }, { title: '单据编号', dataIndex: 'docNo', width: 150 },
  { title: '单据类型', dataIndex: 'bizType', width: 100 }, { title: '物料编码', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 }, { title: '仓库', dataIndex: 'warehouse', width: 100 },
  { title: '数量变化', dataIndex: 'qty', width: 90 }, { title: '结存数量', dataIndex: 'balance', width: 90 },
  { title: '关联工单', dataIndex: 'orderNo', width: 150 }, { title: '操作人', dataIndex: 'operator', width: 90 },
]
onRefresh()
</script>