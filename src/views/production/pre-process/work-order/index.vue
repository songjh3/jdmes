<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="工单号"><a-input v-model:value="query.orderNo" placeholder="请输入工单号" allow-clear /></a-form-item>
      <a-form-item label="物料"><a-input v-model:value="query.material" placeholder="请输入物料" allow-clear /></a-form-item>
      <a-form-item label="工单类型"><a-select v-model:value="query.orderType" placeholder="全部" style="width: 130px" :options="orderTypeOptions" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增工单</a-button>
        <a-button>导出Excel</a-button>
      </template>
    </SearchPanel>

    <div v-if="selectedRowKeys.length > 0" class="batch-bar">
      <span class="batch-info">已选 {{ selectedRowKeys.length }} 项</span>
      <a-space>
        <a-button type="primary" @click="onBatchRelease">发布产线</a-button>
        <a-button @click="onBatchStart">开工</a-button>
        <a-button @click="onBatchSuspend">挂起</a-button>
        <a-button danger @click="onBatchForceClose">强制关闭</a-button>
      </a-space>
    </div>

    <a-card class="table-card" :bordered="false">
      <AppTable
        :data-source="tableData"
        :columns="columns"
        :loading="loading"
        :pagination="pagination"
        :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
        :row-key="(record) => record.id"
        @change="onPageChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'"><a-space><a-button type="link" size="small" @click="onView(record)">查看</a-button><a-button v-if="record.status === '生产中'" type="link" size="small" @click="onReportComplete(record)">报工</a-button></a-space></template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增工单弹窗 -->
    <a-modal v-model:open="createVisible" :title="null" :footer="null" :width="560" :closable="false" destroy-on-close>
      <div class="create-modal">
        <div class="create-header">
          <div class="create-icon"><file-add-outlined /></div>
          <div class="create-title">新增前工序工单</div>
          <div class="create-desc">选择计划并设置排产数量</div>
        </div>

        <a-form layout="vertical">
          <a-form-item label="选择计划" name="planNo" :rules="[{ required: true, message: '请选择计划' }]">
            <a-select v-model:value="createForm.planNo" placeholder="请选择计划编号" :options="planOptions" @change="onPlanChange" size="large" show-search />
          </a-form-item>

          <div v-if="selectedPlan" class="plan-info">
            <div class="plan-info-row"><span class="label">物料：</span><span class="val">{{ selectedPlan.materialName }}（{{ selectedPlan.materialNo }}）</span></div>
            <div class="plan-info-row"><span class="label">规格：</span><span class="val">{{ selectedPlan.spec }}</span></div>
            <div class="plan-info-row"><span class="label">计划数量：</span><span class="val">{{ selectedPlan.planQty }}</span></div>
            <div class="plan-info-row"><span class="label">已排产：</span><span class="val">{{ selectedPlan.scheduledQty || 0 }}</span></div>
            <div class="plan-info-row"><span class="label">可排产：</span><span class="val">{{ selectedPlan.remainQty || selectedPlan.planQty - (selectedPlan.scheduledQty || 0) }}</span></div>
          </div>

          <a-form-item label="工单编号" name="orderNo">
            <a-input v-model:value="createForm.orderNo" disabled />
          </a-form-item>

          <a-form-item label="排产数量" name="qty" :rules="[{ required: true, message: '请输入排产数量' }]">
            <a-input-number v-model:value="createForm.qty" :min="1" :max="maxQty" style="width: 100%" placeholder="请输入排产数量" />
          </a-form-item>

          <a-form-item label="工单类型" name="orderType" :rules="[{ required: true, message: '请选择工单类型' }]">
            <a-select v-model:value="createForm.orderType" placeholder="请选择工单类型" :options="orderTypeCreateOptions" size="large" />
          </a-form-item>
        </a-form>

        <div class="create-footer">
          <a-button @click="createVisible = false">取消</a-button>
          <a-button type="primary" :loading="creating" :disabled="!createForm.planNo || !createForm.qty" @click="onCreateSubmit">
            <check-circle-outlined /> 确认排产
          </a-button>
        </div>
      </div>
    </a-modal>

    <!-- 发布产线弹窗 -->
    <a-modal v-model:open="releaseVisible" :title="null" :footer="null" :width="560" :closable="false" destroy-on-close>
      <div class="release-modal">
        <div class="release-header">
          <div class="release-icon"><send-outlined /></div>
          <div class="release-title">发布产线</div>
          <div class="release-desc">将选中的 {{ releaseItems.length }} 个工单发布到目标车间/工段</div>
        </div>
        <div class="release-order-list">
          <a-tag v-for="item in releaseItems" :key="item.id" color="blue">{{ item.orderNo }}</a-tag>
        </div>
        <a-divider style="margin: 12px 0" />
        <a-form layout="vertical">
          <a-form-item label="① 选择目标车间" name="workshop">
            <a-select v-model:value="releaseForm.workshop" placeholder="请选择车间" :options="wsOptions" @change="onWorkshopChange" size="large">
              <template #option="{ label }"><span><shop-outlined /> {{ label }}</span></template>
            </a-select>
          </a-form-item>
          <a-form-item label="② 选择目标工段" name="section">
            <a-select v-model:value="releaseForm.section" placeholder="请先选择车间" :options="secOptions" :disabled="!releaseForm.workshop" size="large" @change="onSectionChange">
              <template #option="{ label }"><span><partition-outlined /> {{ label }}</span></template>
            </a-select>
          </a-form-item>
          <a-form-item label="③ 选择目标班组（可选）" name="team">
            <a-select v-model:value="releaseForm.team" placeholder="请先选择工段" :options="teamOptions" :disabled="!releaseForm.section" size="large" allow-clear>
              <template #option="{ label }"><span><team-outlined /> {{ label }}</span></template>
            </a-select>
          </a-form-item>
        </a-form>
        <div class="release-footer">
          <a-button @click="releaseVisible = false">取消</a-button>
          <a-button type="primary" :loading="releasing" :disabled="!releaseForm.workshop || !releaseForm.section" @click="onReleaseSubmit"><check-circle-outlined /> 确认发布</a-button>
        </div>
      </div>
    </a-modal>

    <!-- 工单报工弹窗 -->
    <a-modal v-model:open="reportVisible" title="工单报工" :footer="null" :width="700">
      <template v-if="reportOrder">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="工单号">{{ reportOrder.orderNo }}</a-descriptions-item>
          <a-descriptions-item label="物料名称">{{ reportOrder.materialName }}</a-descriptions-item>
          <a-descriptions-item label="物料编码">{{ reportOrder.materialNo }}</a-descriptions-item>
          <a-descriptions-item label="计划数量">{{ reportOrder.qty }}</a-descriptions-item>
          <a-descriptions-item label="工段">{{ reportOrder.section }}</a-descriptions-item>
          <a-descriptions-item label="车间">{{ reportOrder.workshop }}</a-descriptions-item>
        </a-descriptions>

        <h4 style="margin-bottom:8px">已报工记录</h4>
        <a-table :data-source="reportList" :columns="reportColumns" row-key="id" :pagination="false" size="small" style="margin-bottom:16px">
          <template #bodyCell="{ column, record }">
            <template v-if="column.dataIndex === 'batchNo'"><span style="font-family:monospace;font-weight:600">{{ record.batchNo }}</span></template>
          </template>
        </a-table>

        <a-divider />
        <a-button type="primary" :loading="reporting" @click="onReportSubmit" :disabled="reportList.length >= reportOrder.qty">
          <check-circle-outlined /> 新增报工
        </a-button>
        <span v-if="reportList.length >= reportOrder.qty" style="color:#999;margin-left:8px">已全部报工完成</span>
        <a-alert v-if="reportList.length > 0" style="margin-top:12px" type="info" message="库存操作" :description="`完工入库：${reportOrder.materialName} × 本次报工数量 → 半成品仓 L99999，批号：${reportOrder.orderNo}-${String(reportList.length + 1).padStart(3, '0')}`" show-icon />
      </template>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive, computed } from 'vue'
import { message, Modal } from 'ant-design-vue'
import { SendOutlined, ShopOutlined, PartitionOutlined, TeamOutlined, CheckCircleOutlined, FileAddOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getPreProcessWorkOrderList, getPreProcessPlanList, createPreProcessWorkOrder, getPreProcessWorkshopList, getPreProcessSectionList, getPreProcessTeamList, batchReleaseOrders, batchStartOrders, batchSuspendOrders, batchForceCloseOrders, reportWorkOrderComplete } from '@/api/modules/production'
import { ORDER_STATUS_OPTIONS, ORDER_TYPE_OPTIONS } from '@/utils/constants'

const query = reactive({ orderNo: '', material: '', orderType: '', status: '' })
const statusOptions = ORDER_STATUS_OPTIONS
const orderTypeOptions = ORDER_TYPE_OPTIONS
const selectedRowKeys = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getPreProcessWorkOrderList)

const columns = [
  { title: '工单号', dataIndex: 'orderNo', width: 150 },
  { title: '计划编号', dataIndex: 'planNo', width: 150 },
  { title: '物料号', dataIndex: 'materialNo', width: 130 },
  { title: '物料名称', dataIndex: 'materialName', width: 150 },
  { title: '规格', dataIndex: 'spec', width: 180 },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '完成数量', dataIndex: 'completedQty', width: 90 },
  { title: '车间', dataIndex: 'workshop', width: 110 },
  { title: '工段', dataIndex: 'section', width: 130 },
  { title: '工单类型', dataIndex: 'orderType', width: 100 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

function onSelectChange(keys) { selectedRowKeys.value = keys }
function getSelectedRecords() { return tableData.value.filter((r) => selectedRowKeys.value.includes(r.id)) }

const STATUS_MAP = {
  '开工': ['已发布'],
  '挂起': ['生产中'],
  '强制关闭': ['待派工', '已发布', '生产中', '已挂起'],
}

async function batchAction(actionName, actionFn, records) {
  let items = records || getSelectedRecords()
  if (items.length === 0) { message.warning('请先选择工单'); return }
  const allowed = STATUS_MAP[actionName]
  if (allowed) {
    const filtered = items.filter((r) => allowed.includes(r.status))
    if (filtered.length === 0) { message.warning(`选中的工单中没有状态为「${allowed.join('/')}」的工单`); return }
    if (filtered.length < items.length) { message.info(`已自动过滤 ${items.length - filtered.length} 个状态不符合的工单，剩余 ${filtered.length} 个`); items = filtered }
  }
  const ids = items.map((r) => r.id)
  Modal.confirm({
    title: `确认${actionName}`,
    content: `确定要对选中的 ${ids.length} 个工单执行「${actionName}」操作吗？`,
    onOk: async () => {
      try { await actionFn(ids); message.success(`${actionName}成功`); selectedRowKeys.value = []

onRefresh() }
      catch { message.error(`${actionName}失败`) }
    },
  })
}

function onBatchStart(records) { batchAction('开工', batchStartOrders, records) }
function onBatchSuspend(records) { batchAction('挂起', batchSuspendOrders, records) }
function onBatchForceClose(records) { batchAction('强制关闭', batchForceCloseOrders, records) }

/* ===== 新增工单弹窗 ===== */
const createVisible = ref(false)
const creating = ref(false)
const createForm = reactive({ planNo: '', orderNo: '', qty: 1, orderType: '标准生产' })
const selectedPlan = ref(null)
const planOptions = ref([])
const orderTypeCreateOptions = ORDER_TYPE_OPTIONS.filter((o) => o.value !== '')
const maxQty = computed(() => {
  if (!selectedPlan.value) return 1
  return selectedPlan.value.remainQty || Math.max(0, selectedPlan.value.planQty - (selectedPlan.value.scheduledQty || 0))
})

function genOrderNo() {
  const today = new Date()
  const prefix = `WO${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`
  const maxId = tableData.value.reduce((m, r) => Math.max(m, r.id || 0), 0)
  return `${prefix}${String(maxId + 1).padStart(4, '0')}`
}

async function loadPlanOptions() {
  try {
    const res = await getPreProcessPlanList({ page: 1, pageSize: 999 })
    planOptions.value = (res.records || []).map((r) => ({
      label: `${r.planNo} - ${r.materialName} (剩余${r.remainQty || r.planQty - (r.scheduledQty || 0)})`,
      value: r.planNo,
    }))
  } catch { planOptions.value = [] }
}

async function onPlanChange(val) {
  try {
    const res = await getPreProcessPlanList({ page: 1, pageSize: 999 })
    selectedPlan.value = (res.records || []).find((r) => r.planNo === val) || null
    createForm.qty = selectedPlan.value ? (selectedPlan.value.remainQty || Math.max(0, selectedPlan.value.planQty - (selectedPlan.value.scheduledQty || 0))) : 1
  } catch { selectedPlan.value = null }
}

async function onAdd() {
  createForm.planNo = ''; createForm.qty = 1; createForm.orderType = '标准生产'; selectedPlan.value = null
  createForm.orderNo = genOrderNo()
  await loadPlanOptions()
  createVisible.value = true
}

async function onCreateSubmit() {
  if (!createForm.planNo || !createForm.qty) { message.warning('请选择计划并输入排产数量'); return }
  creating.value = true
  try {
    await createPreProcessWorkOrder({
      planNo: createForm.planNo,
      orderNo: createForm.orderNo,
      materialNo: selectedPlan.value?.materialNo || '',
      materialName: selectedPlan.value?.materialName || '',
      spec: selectedPlan.value?.spec || '',
      qty: createForm.qty,
      completedQty: 0,
      orderType: createForm.orderType,
      status: '待派工',
      section: selectedPlan.value?.section || '',
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    message.success('新增工单成功')
    createVisible.value = false

onRefresh()
  } catch { message.error('新增工单失败') }
  finally { creating.value = false }
}

/* ===== 发布产线弹窗 ===== */
const releaseVisible = ref(false)
const releasing = ref(false)
const releaseItems = ref([])
const releaseForm = reactive({ workshop: '', section: '', team: '' })
const wsOptions = ref([])
const secOptions = ref([])
const teamOptions = ref([])

async function loadReleaseData() {
  try {
    const wsRes = await getPreProcessWorkshopList({ page: 1, pageSize: 999 })
    wsOptions.value = (wsRes.records || []).map((r) => ({ label: r.name, value: r.name }))
  } catch { wsOptions.value = [] }
}
async function onWorkshopChange(val) {
  releaseForm.section = ''; releaseForm.team = ''; secOptions.value = []; teamOptions.value = []
  if (!val) return
  try {
    const secRes = await getPreProcessSectionList({ page: 1, pageSize: 999 })
    secOptions.value = (secRes.records || []).filter((r) => r.workshop === val).map((r) => ({ label: r.name, value: r.name }))
  } catch { secOptions.value = [] }
}
async function onSectionChange(val) {
  releaseForm.team = ''; teamOptions.value = []
  if (!val) return
  try {
    const teamRes = await getPreProcessTeamList({ page: 1, pageSize: 999 })
    teamOptions.value = (teamRes.records || []).filter((r) => r.section === val).map((r) => ({ label: r.name, value: r.name }))
  } catch { teamOptions.value = [] }
}
async function onBatchRelease() {
  const items = getSelectedRecords()
  if (items.length === 0) { message.warning('请先选择工单'); return }
  releaseItems.value = items; releaseForm.workshop = ''; releaseForm.section = ''; releaseForm.team = ''
  secOptions.value = []; teamOptions.value = []
  await loadReleaseData(); releaseVisible.value = true
}
async function onReleaseSubmit() {
  if (!releaseForm.workshop || !releaseForm.section) { message.warning('请选择车间和工段'); return }
  releasing.value = true
  try {
    const ids = releaseItems.value.map((r) => r.id)
    await batchReleaseOrders(ids, { workshop: releaseForm.workshop, section: releaseForm.section, team: releaseForm.team })
    message.success('发布产线成功'); releaseVisible.value = false; selectedRowKeys.value = []

onRefresh()
  } catch { message.error('发布产线失败') }
  finally { releasing.value = false }
}

/* ===== 工单报工 ===== */
const reportVisible = ref(false)
const reporting = ref(false)
const reportOrder = ref(null)
const reportList = ref([])
const reportColumns = [
  { title: '报工批号', dataIndex: 'batchNo', width: 180 },
  { title: '料号', dataIndex: 'materialNo', width: 130 },
  { title: '报工数量', dataIndex: 'qty', width: 90 },
  { title: '报工人', dataIndex: 'operator', width: 90 },
  { title: '报工时间', dataIndex: 'createTime', width: 170 },
]

async function onReportComplete(record) {
  reportOrder.value = record
  reportList.value = []
  const res = await getPreProcessWorkOrderList({ page: 1, pageSize: 999 })
  const existing = (res.records || []).filter((r) => r.parentOrderNo === record.orderNo)
  if (existing.length > 0) {
    reportList.value = existing.map((r, i) => ({
      id: r.id, batchNo: `${record.orderNo}-${String(i + 1).padStart(3, '0')}`,
      materialNo: record.materialNo, qty: r.qty, operator: '张三', createTime: r.createTime,
    }))
  }
  reportVisible.value = true
}

async function onReportSubmit() {
  if (!reportOrder.value) return
  reporting.value = true
  const nextSeq = reportList.value.length + 1
  const batchNo = `${reportOrder.value.orderNo}-${String(nextSeq).padStart(3, '0')}`
  try {
    await reportWorkOrderComplete({
      orderNo: reportOrder.value.orderNo,
      materialNo: reportOrder.value.materialNo,
      materialName: reportOrder.value.materialName,
      qty: 1,
      section: reportOrder.value.section,
      workshop: reportOrder.value.workshop,
      batchNo,
    })
    message.success(`报工成功，批号: ${batchNo}`)
    reportList.value.push({ id: Date.now(), batchNo, materialNo: reportOrder.value.materialNo, qty: 1, operator: '张三', createTime: new Date().toISOString().replace('T', ' ').substring(0, 19) })
    if (reportList.value.length >= reportOrder.value.qty) {
      reportVisible.value = false
      onRefresh()
    }
  } catch { message.error('报工失败') }
  finally { reporting.value = false }
}

function onView(record) { message.info(`工单:${record.orderNo}，物料:${record.materialName}`) }

onRefresh()
</script>

<style scoped lang="less">
.batch-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.batch-info { font-size: 13px; color: #1890ff; font-weight: 500; }
.create-modal, .release-modal { padding: 0; }
.create-header, .release-header { text-align: center; padding: 24px 0 8px; }
.create-icon, .release-icon { font-size: 40px; color: #1890ff; margin-bottom: 8px; }
.create-title, .release-title { font-size: 18px; font-weight: 600; color: #1a1a1a; }
.create-desc, .release-desc { font-size: 13px; color: #8c8c8c; margin-top: 4px; }
.create-footer, .release-footer { display: flex; justify-content: flex-end; gap: 12px; padding: 16px 0 0; border-top: 1px solid #f0f0f0; margin-top: 8px; }
.release-order-list { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; padding: 12px 24px 0; max-height: 80px; overflow-y: auto; }
.plan-info { background: #f6f8fa; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; }
.plan-info-row { display: flex; font-size: 13px; line-height: 26px; }
.plan-info-row .label { color: #8c8c8c; width: 80px; flex-shrink: 0; }
.plan-info-row .val { color: #1a1a1a; font-weight: 500; }
</style>