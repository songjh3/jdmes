<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="不合格编号"><a-input v-model:value="query.ncrNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="来源检验单"><a-input v-model:value="query.sourceCheckNo" placeholder="请输入来源检验单" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '待处理' ? 'orange' : record.status === '处理中' ? 'blue' : record.status === '已关闭' ? 'green' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onProcess(record)">处理</a-button>
              <a-button v-if="record.action === '返工' && record.status === '已关闭'" type="link" size="small" @click="onViewRework(record)">查看返工单</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
    <!-- 处理弹窗 -->
    <a-modal v-model:open="showModal" title="不合格品处理" @ok="onSubmit" :confirm-loading="submitting" width="300">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="不合格编号"><a-input v-model:value="formData.ncrNo" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="来源检验单"><a-input v-model:value="formData.sourceCheckNo" disabled /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="工单号"><a-input v-model:value="formData.workOrder" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="物料名称"><a-input v-model:value="formData.materialName" disabled /></a-form-item></a-col>
        </a-row>
        <a-form-item label="缺陷描述"><a-textarea v-model:value="formData.defectDesc" disabled :rows="3" /></a-form-item>
        <a-form-item label="处理方式"><a-select v-model:value="formData.action" placeholder="请选择处理方式" :options="actionOptions" /></a-form-item>
        <a-form-item label="处理意见"><a-textarea v-model:value="formData.remark" :rows="2" placeholder="请输入处理意见" /></a-form-item>
        <div v-if="formData.action === '拒收'" class="rework-tip">
          <info-circle-outlined style="color:#ff4d4f;margin-right:6px" />
          选择「拒收」后将自动扣减 {{ formData.materialName }} 的库存并写入库存日志（整批退回供应商）
        </div>
        <div v-if="formData.action === '返工'" class="rework-tip">
          <info-circle-outlined style="color:#1890ff;margin-right:6px" />
          选择「返工」后将自动生成返工工单，关联原始工单 {{ formData.workOrder }}
        </div>
      </a-form>
    </a-modal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { message, Modal } from 'ant-design-vue'
import { InfoCircleOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getNcrList, updateNcr, createReworkOrder, rejectInventory } from '@/api/modules/quality'
const router = useRouter()
const query = reactive({ ncrNo: '', sourceCheckNo: '', status: '' })
const statusOptions = [{ label: '全部', value: '' }, { label: '待处理', value: '待处理' }, { label: '处理中', value: '处理中' }, { label: '已关闭', value: '已关闭' }]
const actionOptions = [{ label: '返工', value: '返工' }, { label: '报废', value: '报废' }, { label: '让步接收', value: '让步接收' }, { label: '拒收', value: '拒收' }]
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getNcrList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive({})
const columns = [
  { title: '不合格编号', dataIndex: 'ncrNo', width: 140 },
  { title: '来源检验单', dataIndex: 'sourceCheckNo', width: 140 },
  { title: '工单号', dataIndex: 'workOrder', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 150 },
  { title: '缺陷描述', dataIndex: 'defectDesc', ellipsis: true },
  { title: '处理方式', dataIndex: 'actionType', width: 90 },
  { title: '处理人', dataIndex: 'handler', width: 90 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 150, fixed: 'right' },
]
function onProcess(record) { editId.value = record.id; Object.assign(formData, record); formData.action = record.action; showModal.value = true }
function onViewRework(record) { router.push({ path: '/production/assembly/work-order', query: { parentOrderNo: record.workOrder } }) }
async function onSubmit() {
  if (!formData.action) { message.warning('请选择处理方式'); return }
  submitting.value = true
  try {
    await updateNcr(editId.value, { action: formData.action, handler: 'admin', remark: formData.remark, status: '已关闭' })
    if (formData.action === '返工') {
      await createReworkOrder({ originalOrderNo: formData.workOrder, ncrNo: formData.ncrNo, materialNo: formData.materialNo, materialName: formData.materialName, qty: formData.defectQty || 1 })
    } else if (formData.action === '拒收') {
      await rejectInventory({ materialNo: formData.materialNo, materialName: formData.materialName, qty: formData.defectQty || 1, ncrNo: formData.ncrNo, warehouse: '原材料仓', operator: 'admin' })
    }
    message.success('处理成功'); showModal.value = false; onRefresh()
  } catch {} finally { submitting.value = false }
}
onRefresh()
</script>