<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="用户名"><a-input v-model:value="query.username" placeholder="请输入用户名" allow-clear /></a-form-item>
      <a-form-item label="姓名"><a-input v-model:value="query.realName" placeholder="请输入姓名" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增用户</a-button>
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

    <a-modal v-model:open="showModal" :title="editId ? '编辑用户' : '新增用户'" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="用户名" :rules="[{ required: true }]"><a-input v-model:value="formData.username" placeholder="请输入用户名" /></a-form-item>
        <a-form-item label="姓名" :rules="[{ required: true }]"><a-input v-model:value="formData.realName" placeholder="请输入姓名" /></a-form-item>
        <a-form-item label="手机号"><a-input v-model:value="formData.phone" placeholder="请输入手机号" /></a-form-item>
        <a-form-item label="邮箱"><a-input v-model:value="formData.email" placeholder="请输入邮箱" /></a-form-item>
        <a-form-item label="角色"><a-select v-model:value="formData.role" :options="roleOptions" placeholder="请选择角色" /></a-form-item>
        <a-form-item label="部门"><a-input v-model:value="formData.dept" placeholder="请输入部门" /></a-form-item>
        <a-form-item label="状态"><a-select v-model:value="formData.status" :options="statusOptions.filter(o => o.value)" placeholder="请选择" /></a-form-item>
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
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ username: '', realName: '', status: '' })
const statusOptions = STATUS_OPTIONS
const roleOptions = [
  { label: '管理员', value: 'admin' },
  { label: '生产主管', value: 'production_manager' },
  { label: '质检员', value: 'inspector' },
  { label: '操作员', value: 'operator' },
  { label: '只读用户', value: 'readonly' },
]
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({})

// 模拟 API 函数 (后续替换为真实接口)
const mockFetch = () => Promise.resolve({ records: mockData, total: mockData.length })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(mockFetch)

const mockData = [
  { id: 1, username: 'admin', realName: '系统管理员', phone: '13800138000', email: 'admin@mes.com', role: '管理员', dept: '信息部', status: '启用' },
  { id: 2, username: 'zhangsan', realName: '张三', phone: '13900139000', email: 'zhangsan@mes.com', role: '生产主管', dept: '生产部', status: '启用' },
  { id: 3, username: 'lisi', realName: '李四', phone: '13700137000', email: 'lisi@mes.com', role: '质检员', dept: '品质部', status: '启用' },
  { id: 4, username: 'wangwu', realName: '王五', phone: '13600136000', email: 'wangwu@mes.com', role: '操作员', dept: '生产部', status: '禁用' },
  { id: 5, username: 'zhaoliu', realName: '赵六', phone: '13500135000', email: 'zhaoliu@mes.com', role: '设备维护员', dept: '设备部', status: '启用' },
  { id: 6, username: 'sunqi', realName: '孙七', phone: '13400134000', email: 'sunqi@mes.com', role: '仓库管理员', dept: '仓储部', status: '启用' },
  { id: 7, username: 'zhouba', realName: '周八', phone: '13300133000', email: 'zhouba@mes.com', role: '生产主管', dept: '生产部', status: '启用' },
  { id: 8, username: 'wujiu', realName: '吴九', phone: '13200132000', email: 'wujiu@mes.com', role: '质检员', dept: '品质部', status: '启用' },
  { id: 9, username: 'zhengshi', realName: '郑十', phone: '13100131000', email: 'zhengshi@mes.com', role: '操作员', dept: '生产部', status: '启用' },
  { id: 10, username: 'chenyi', realName: '陈一', phone: '13000130000', email: 'chenyi@mes.com', role: '只读用户', dept: '技术部', status: '启用' },
  { id: 11, username: 'liuer', realName: '刘二', phone: '15900159000', email: 'liuer@mes.com', role: '操作员', dept: '生产部', status: '禁用' },
  { id: 12, username: 'reader', realName: '只读用户', phone: '15800158000', email: 'reader@mes.com', role: '只读用户', dept: '财务部', status: '启用' },
]

const columns = [
  { title: '用户名', dataIndex: 'username', width: 120 },
  { title: '姓名', dataIndex: 'realName', width: 120 },
  { title: '手机号', dataIndex: 'phone', width: 130 },
  { title: '邮箱', dataIndex: 'email', width: 200 },
  { title: '角色', dataIndex: 'role', width: 120 },
  { title: '部门', dataIndex: 'dept', width: 120 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
]

function onAdd() { editId.value = null; Object.keys(formData).forEach(k => delete formData[k]); showModal.value = true }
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