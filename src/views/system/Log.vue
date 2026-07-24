<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="操作人"><a-input v-model:value="query.operator" placeholder="请输入操作人" allow-clear /></a-form-item>
      <a-form-item label="操作模块"><a-input v-model:value="query.module" placeholder="请输入操作模块" allow-clear /></a-form-item>
      <a-form-item label="操作时间">
        <a-range-picker v-model:value="query.dateRange" />
      </a-form-item>
      <template #actions>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'result'">
            <a-tag :color="record.result === '成功' ? 'success' : 'error'">{{ record.result }}</a-tag>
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

const query = reactive({ operator: '', module: '', dateRange: [] })

const mockData = [
  { id: 1, operator: 'admin', module: '生产管理', action: '新增前工序计划', target: 'RSMO251100517', ip: '192.168.1.100', time: '2026-07-23 09:15:30', result: '成功' },
  { id: 2, operator: 'zhangsan', module: '质量管理', action: '填写检验报告', target: 'SJ260608001', ip: '192.168.1.101', time: '2026-07-23 09:20:45', result: '成功' },
  { id: 3, operator: 'lisi', module: '设备管理', action: '新增设备点检', target: 'DJ20260723001', ip: '192.168.1.102', time: '2026-07-23 08:30:00', result: '成功' },
  { id: 4, operator: 'admin', module: '系统管理', action: '用户登录', target: 'admin', ip: '192.168.1.100', time: '2026-07-23 08:00:00', result: '成功' },
  { id: 5, operator: 'wangwu', module: '基础数据', action: '修改物料信息', target: '302306010000502', ip: '192.168.1.103', time: '2026-07-22 16:45:12', result: '成功' },
  { id: 6, operator: 'admin', module: '系统管理', action: '删除用户', target: 'test_user', ip: '192.168.1.100', time: '2026-07-22 14:20:00', result: '失败' },
  { id: 7, operator: 'zhaoliu', module: '设备管理', action: '新增设备保养', target: 'BY202607001', ip: '192.168.1.105', time: '2026-07-22 11:00:00', result: '成功' },
  { id: 8, operator: 'admin', module: '系统管理', action: '修改角色权限', target: 'prod_mgr', ip: '192.168.1.100', time: '2026-07-22 10:30:00', result: '成功' },
  { id: 9, operator: 'zhangsan', module: '生产管理', action: '派工', target: 'WO2025110006', ip: '192.168.1.101', time: '2026-07-22 09:00:00', result: '成功' },
  { id: 10, operator: 'lisi', module: '质量管理', action: '填写来料检验', target: 'IQC202607001', ip: '192.168.1.102', time: '2026-07-22 08:30:00', result: '成功' },
  { id: 11, operator: 'sunqi', module: '基础数据', action: '新增周转箱', target: 'BOX004', ip: '192.168.1.106', time: '2026-07-21 16:00:00', result: '成功' },
  { id: 12, operator: 'admin', module: '系统管理', action: '用户登录', target: 'admin', ip: '192.168.1.100', time: '2026-07-21 08:00:00', result: '成功' },
]

const mockFetch = () => Promise.resolve({ records: mockData, total: mockData.length })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(mockFetch)

const columns = [
  { title: '序号', dataIndex: 'id', width: 60 },
  { title: '操作人', dataIndex: 'operator', width: 100 },
  { title: '操作模块', dataIndex: 'module', width: 100 },
  { title: '操作类型', dataIndex: 'action', width: 150 },
  { title: '操作对象', dataIndex: 'target', width: 180 },
  { title: 'IP地址', dataIndex: 'ip', width: 140 },
  { title: '操作时间', dataIndex: 'time', width: 170 },
  { title: '结果', dataIndex: 'result', width: 80 },
]

onRefresh()
</script>