<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="角色名称"><a-input v-model:value="query.roleName" placeholder="请输入角色名称" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增角色</a-button>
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
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
              <a-popconfirm title="确认删除?" @confirm="onDelete(record)">
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showModal" :title="editId ? '编辑角色' : '新增角色'" @ok="onSubmit" :confirm-loading="submitting" :width="700">
      <a-form layout="vertical">
        <a-form-item label="角色名称" :rules="[{ required: true }]"><a-input v-model:value="formData.roleName" placeholder="请输入角色名称" /></a-form-item>
        <a-form-item label="角色编码"><a-input v-model:value="formData.roleCode" placeholder="请输入角色编码" /></a-form-item>
        <a-form-item label="权限分配">
          <a-tree
            v-model:checked-keys="checkedKeys"
            checkable
            :tree-data="permissionTree"
            :default-expand-all="true"
          />
        </a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入备注" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'

const query = reactive({ roleName: '' })
const statusOptions = [
  { label: '全部', value: '' },
  { label: '启用', value: '启用' },
  { label: '禁用', value: '禁用' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({})
const checkedKeys = ref([])

const permissionTree = [
  { title: '生产管理', key: 'production', children: [
    { title: '前工序计划', key: 'production:pre-plan' },
    { title: '前工序工单', key: 'production:pre-order' },
    { title: '总装计划', key: 'production:asm-plan' },
    { title: '总装工单', key: 'production:asm-order' },
    { title: '车间维护', key: 'production:workshop' },
    { title: '工段维护', key: 'production:section' },
    { title: '班组维护', key: 'production:team' },
    { title: '产线维护', key: 'production:line' },
    { title: '工站维护', key: 'production:station' },
    { title: '条码管理', key: 'production:barcode' },
    { title: '过站记录', key: 'production:record' },
  ]},
  { title: '质量管理', key: 'quality', children: [
    { title: '来料检验', key: 'quality:incoming' },
    { title: '过程检验', key: 'quality:process' },
    { title: '成品OQC检验', key: 'quality:oqc' },
    { title: '检验配置', key: 'quality:config' },
  ]},
  { title: '设备管理', key: 'equipment', children: [
    { title: '设备台账', key: 'equipment:list' },
    { title: '设备点检', key: 'equipment:check' },
    { title: '设备巡检', key: 'equipment:patrol' },
    { title: '设备保养', key: 'equipment:maintenance' },
  ]},
  { title: '基础数据', key: 'basic-data', children: [
    { title: '物料管理', key: 'basic:material' },
    { title: '首检配置', key: 'basic:first-inspection' },
    { title: '巡检配置', key: 'basic:patrol-inspection' },
    { title: '抽检配置', key: 'basic:sampling-inspection' },
    { title: '点检配置', key: 'basic:check-config' },
    { title: '维保定义', key: 'basic:maintenance-def' },
    { title: '周转箱定义', key: 'basic:transport-box' },
  ]},
  { title: '系统管理', key: 'system', children: [
    { title: '用户管理', key: 'system:user' },
    { title: '角色权限', key: 'system:role' },
    { title: '操作日志', key: 'system:log' },
  ]},
]

const mockData = [
  { id: 1, roleName: '系统管理员', roleCode: 'admin', status: '启用', remark: '系统最高权限' },
  { id: 2, roleName: '生产主管', roleCode: 'prod_mgr', status: '启用', remark: '生产管理权限' },
  { id: 3, roleName: '质检员', roleCode: 'inspector', status: '启用', remark: '质量检验权限' },
  { id: 4, roleName: '操作员', roleCode: 'operator', status: '启用', remark: '基础操作权限' },
  { id: 5, roleName: '设备维护员', roleCode: 'equip_mgr', status: '启用', remark: '设备管理权限' },
  { id: 6, roleName: '仓库管理员', roleCode: 'wh_mgr', status: '启用', remark: '仓储管理权限' },
  { id: 7, roleName: '只读用户', roleCode: 'readonly', status: '启用', remark: '仅查看权限' },
  { id: 8, roleName: '质量主管', roleCode: 'qc_mgr', status: '启用', remark: '质量管理权限' },
  { id: 9, roleName: '生产经理', roleCode: 'prod_dir', status: '启用', remark: '生产全面管理权限' },
  { id: 10, roleName: '访客', roleCode: 'guest', status: '禁用', remark: '临时访问权限' },
]

const mockFetch = () => Promise.resolve({ records: mockData, total: mockData.length })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(mockFetch)

const columns = [
  { title: '角色名称', dataIndex: 'roleName', width: 130 },
  { title: '角色编码', dataIndex: 'roleCode', width: 120 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); checkedKeys.value = []; showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
function onSubmit() { message.success('保存成功'); showModal.value = false; onRefresh() }
function onDelete(record) {
  const idx = mockData.findIndex(d => d.id === record.id)
  if (idx > -1) mockData.splice(idx, 1)
  message.success('删除成功')
  onRefresh()
}

onRefresh()
</script>