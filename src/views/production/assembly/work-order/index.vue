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
          <template v-if="column.dataIndex === 'action'">
            <a-space><a-button type="link" size="small" @click="onView(record)">查看</a-button><a-button type="link" size="small" @click="onBarcode(record)">条码</a-button></a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增工单弹窗 -->
    <a-modal v-model:open="createVisible" :title="null" :footer="null" :width="560" :closable="false" destroy-on-close>
      <div class="create-modal">
        <div class="create-header">
          <div class="create-icon"><file-add-outlined /></div>
          <div class="create-title">新增总装工单</div>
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
            <div class="plan-info-row"><span class="label">可排产：</span><span class="val">{{ selectedPlan.remainQty || 0 }}</span></div>
          </div>

          <a-form-item label="产线" name="line">
            <a-select v-model:value="createForm.line" placeholder="请选择产线" :options="lineOptions" size="large" />
          </a-form-item>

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
          <div class="release-desc">将选中的 {{ releaseItems.length }} 个工单发布到目标车间/产线</div>
        </div>
        <div class="release-order-list"><a-tag v-for="item in releaseItems" :key="item.id" color="blue">{{ item.orderNo }}</a-tag></div>
        <a-divider style="margin: 12px 0" />
        <a-form layout="vertical">
          <a-form-item label="① 选择目标车间"><a-select v-model:value="releaseForm.workshop" placeholder="请选择车间" :options="wsOptions" @change="onWorkshopChange" size="large"><template #option="{ label }"><span><shop-outlined /> {{ label }}</span></template></a-select></a-form-item>
          <a-form-item label="② 选择目标产线"><a-select v-model:value="releaseForm.line" placeholder="请先选择车间" :options="lineRelOptions" :disabled="!releaseForm.workshop" size="large"><template #option="{ label }"><span><tool-outlined /> {{ label }}</span></template></a-select></a-form-item>
        </a-form>
        <div class="release-footer">
          <a-button @click="releaseVisible = false">取消</a-button>
          <a-button type="primary" :loading="releasing" :disabled="!releaseForm.workshop || !releaseForm.line" @click="onReleaseSubmit"><check-circle-outlined /> 确认发布</a-button>
        </div>
      </div>
    </a-modal>

    <!-- 条码弹窗 -->
    <a-modal v-model:open="barcodeVisible" :title="`条码管理 - ${barcodeWorkOrder?.orderNo || ''}`" :width="1000" :footer="null">
      <template v-if="barcodeWorkOrder">
        <div class="barcode-toolbar">
          <span class="barcode-summary">已生成 {{ barcodeList.length }} / {{ barcodeWorkOrder.qty }} 个</span>
          <a-space>
            <a-button v-if="barcodeSelectedKeys.length > 0" type="primary" @click="onPrintBarcode">打印 ({{ barcodeSelectedKeys.length }})</a-button>
            <a-button v-if="genMaxQty > 0" @click="onGenerateBarcode">生成条码</a-button>
          </a-space>
        </div>
        <a-table
          :data-source="barcodeList"
          :columns="barcodeColumns"
          row-key="id"
          :pagination="false"
          size="small"
          :row-selection="{ selectedRowKeys: barcodeSelectedKeys, onChange: onBarcodeSelect }"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.dataIndex === 'barcode'"><span class="barcode-text">{{ record.barcode }}</span></template>
            <template v-if="column.dataIndex === 'onlineFlag'"><a-tag :color="record.onlineFlag ? 'success' : 'default'">{{ record.onlineFlag ? '已上线' : '未上线' }}</a-tag></template>
            <template v-if="column.dataIndex === 'offlineFlag'"><a-tag :color="record.offlineFlag ? 'success' : 'default'">{{ record.offlineFlag ? '已下线' : '未下线' }}</a-tag></template>
          </template>
        </a-table>
      </template>
    </a-modal>

    <!-- 打印预览弹窗 -->
    <a-modal v-model:open="printVisible" title="条码打印预览" :footer="null" :width="800" @ok="onPrintConfirm">
      <div class="print-grid">
        <div v-for="item in printItems" :key="item.id" class="print-item">
          <div class="print-qr">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <rect x="10" y="10" width="80" height="80" fill="white" stroke="#333" stroke-width="1"/>
              <rect x="15" y="15" width="10" height="10" fill="#333"/>
              <rect x="30" y="15" width="10" height="10" fill="#333"/>
              <rect x="50" y="15" width="10" height="10" fill="#333"/>
              <rect x="70" y="15" width="10" height="10" fill="#333"/>
              <rect x="15" y="30" width="10" height="10" fill="#333"/>
              <rect x="50" y="30" width="10" height="10" fill="#333"/>
              <rect x="15" y="50" width="10" height="10" fill="#333"/>
              <rect x="30" y="50" width="10" height="10" fill="#333"/>
              <rect x="70" y="50" width="10" height="10" fill="#333"/>
              <rect x="15" y="70" width="10" height="10" fill="#333"/>
              <rect x="30" y="70" width="10" height="10" fill="#333"/>
              <rect x="50" y="70" width="10" height="10" fill="#333"/>
              <rect x="70" y="70" width="10" height="10" fill="#333"/>
            </svg>
          </div>
          <div class="print-label">{{ item.barcode }}</div>
          <div class="print-sub">{{ item.materialName }}</div>
        </div>
      </div>
      <div style="text-align:center;margin-top:16px">
        <a-button type="primary" @click="onPrintConfirm">确认打印</a-button>
        <a-button style="margin-left:8px" @click="printVisible = false">取消</a-button>
      </div>
    </a-modal>
    <a-modal v-model:open="generateVisible" title="生成条码" @ok="onGenerateSubmit" :confirm-loading="generating">
      <a-form layout="vertical">
        <a-form-item label="生成数量"><a-input-number v-model:value="genForm.qty" :min="1" :max="genMaxQty" style="width: 100%" /><div class="form-hint">可生成剩余数量: {{ genMaxQty }}</div></a-form-item>
        <a-form-item v-if="isCustomized" label="客户条码后缀"><a-input v-model:value="genForm.customerSuffix" placeholder="请输入客户指定的条码后缀" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup >
import { ref, reactive, computed } from 'vue'
import { message, Modal } from 'ant-design-vue'
import { SendOutlined, ShopOutlined, ToolOutlined, CheckCircleOutlined, FileAddOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getAssemblyWorkOrderList, getAssemblyPlanList, getAssemblyLineList, getAssemblyWorkshopList, createAssemblyWorkOrder, getAssemblyBarcodeList, generateAssemblyBarcode, batchReleaseOrdersAssembly, batchStartOrdersAssembly, batchSuspendOrdersAssembly, batchForceCloseOrdersAssembly, reportWorkOrderComplete } from '@/api/modules/production'
import { ORDER_STATUS_OPTIONS, ORDER_TYPE_OPTIONS } from '@/utils/constants'

const query = reactive({ orderNo: '', material: '', orderType: '', status: '' })
const statusOptions = ORDER_STATUS_OPTIONS
const orderTypeOptions = ORDER_TYPE_OPTIONS
const selectedRowKeys = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getAssemblyWorkOrderList)

const columns = [
  { title: '工单号', dataIndex: 'orderNo', width: 100 },
  { title: '计划编号', dataIndex: 'planNo', width: 100 },
  { title: '物料号', dataIndex: 'materialNo', width: 150 },
  { title: '物料名称', dataIndex: 'materialName', width: 200 },
  { title: '规格', dataIndex: 'spec', width: 160 },
  { title: '数量', dataIndex: 'qty', width: 80 },
  { title: '完成数量', dataIndex: 'completedQty', width: 90 },
  { title: '车间', dataIndex: 'workshop', width: 130 },
  { title: '产线', dataIndex: 'line', width: 130 },
  { title: '工单类型', dataIndex: 'orderType', width: 100 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '操作', dataIndex: 'action', width: 100, fixed: 'right' },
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
    onOk: async () => { try { await actionFn(ids); message.success(`${actionName}成功`); selectedRowKeys.value = []

onRefresh() } catch { message.error(`${actionName}失败`) } },
  })
}
function onBatchStart(records) { batchAction('开工', batchStartOrdersAssembly, records) }
function onBatchSuspend(records) { batchAction('挂起', batchSuspendOrdersAssembly, records) }
function onBatchForceClose(records) { batchAction('强制关闭', batchForceCloseOrdersAssembly, records) }

/* ===== 新增工单弹窗 ===== */
const createVisible = ref(false)
const creating = ref(false)
const createForm = reactive({ planNo: '', orderNo: '', qty: 1, line: '', orderType: '标准生产' })
const selectedPlan = ref(null)
const planOptions = ref([])
const lineOptions = ref([])
const orderTypeCreateOptions = ORDER_TYPE_OPTIONS.filter((o) => o.value !== '')
const maxQty = computed(() => selectedPlan.value?.remainQty || 0)

function genOrderNo() {
  const today = new Date()
  const prefix = `ASWO${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`
  const maxId = tableData.value.reduce((m, r) => Math.max(m, r.id || 0), 0)
  return `${prefix}${String(maxId + 1).padStart(4, '0')}`
}

async function loadPlanOptions() {
  try {
    const res = await getAssemblyPlanList({ page: 1, pageSize: 999 })
    planOptions.value = (res.records || []).filter((r) => (r.remainQty || 0) > 0).map((r) => ({
      label: `${r.planNo} - ${r.materialName} (剩余${r.remainQty})`,
      value: r.planNo,
    }))
  } catch { planOptions.value = [] }
}

async function loadLineOptions() {
  try {
    const res = await getAssemblyLineList({ page: 1, pageSize: 999 })
    lineOptions.value = (res.records || []).map((r) => ({ label: r.name, value: r.name }))
  } catch { lineOptions.value = [] }
}

async function onPlanChange(val) {
  try {
    const res = await getAssemblyPlanList({ page: 1, pageSize: 999 })
    selectedPlan.value = (res.records || []).find((r) => r.planNo === val) || null
    createForm.qty = selectedPlan.value?.remainQty || 0
    createForm.line = selectedPlan.value?.line || ''
  } catch { selectedPlan.value = null }
}

async function onAdd() {
  createForm.planNo = ''; createForm.qty = 1; createForm.line = ''; createForm.orderType = '标准生产'; selectedPlan.value = null
  createForm.orderNo = genOrderNo()
  await Promise.all([loadPlanOptions(), loadLineOptions()])
  createVisible.value = true
}

async function onCreateSubmit() {
  if (!createForm.planNo || !createForm.qty) { message.warning('请选择计划并输入排产数量'); return }
  creating.value = true
  try {
    await createAssemblyWorkOrder({
      planNo: createForm.planNo,
      orderNo: createForm.orderNo,
      materialNo: selectedPlan.value?.materialNo || '',
      materialName: selectedPlan.value?.materialName || '',
      spec: selectedPlan.value?.spec || '',
      qty: createForm.qty,
      completedQty: 0,
      line: createForm.line,
      orderType: createForm.orderType,
      status: '待派工',
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    message.success('新增工单成功')
    createVisible.value = false
    function onView(record) { message.info(`工单:${record.orderNo}，物料:${record.materialName}`) }

onRefresh()
  } catch { message.error('新增工单失败') }
  finally { creating.value = false }
}

/* ===== 发布产线弹窗 ===== */
const releaseVisible = ref(false)
const releasing = ref(false)
const releaseItems = ref([])
const releaseForm = reactive({ workshop: '', line: '' })
const wsOptions = ref([])
const lineRelOptions = ref([])
async function loadReleaseData() {
  try {
    const wsRes = await getAssemblyWorkshopList({ page: 1, pageSize: 999 })
    wsOptions.value = (wsRes.records || []).map((r) => ({ label: r.name, value: r.name }))
  } catch { wsOptions.value = [] }
}
async function onWorkshopChange(val) {
  releaseForm.line = ''; lineRelOptions.value = []
  if (!val) return
  try {
    const lineRes = await getAssemblyLineList({ page: 1, pageSize: 999 })
    lineRelOptions.value = (lineRes.records || []).filter((r) => r.workshop === val).map((r) => ({ label: r.name, value: r.name }))
  } catch { lineRelOptions.value = [] }
}
async function onBatchRelease() {
  const items = getSelectedRecords()
  if (items.length === 0) { message.warning('请先选择工单'); return }
  releaseItems.value = items; releaseForm.workshop = ''; releaseForm.line = ''
  lineRelOptions.value = []; await loadReleaseData(); releaseVisible.value = true
}
async function onReleaseSubmit() {
  if (!releaseForm.workshop || !releaseForm.line) { message.warning('请选择车间和产线'); return }
  releasing.value = true
  try {
    const ids = releaseItems.value.map((r) => r.id)
    await batchReleaseOrdersAssembly(ids)
    message.success('发布产线成功'); releaseVisible.value = false; selectedRowKeys.value = []

onRefresh()
  } catch { message.error('发布产线失败') }
  finally { releasing.value = false }
}

/* ===== 工单报工 ===== */
const reportVisible = ref(false)
const reporting = ref(false)
const reportOrder = ref(null)
async function onReportComplete(record) { reportOrder.value = record; reportVisible.value = true }
async function onReportSubmit() {
  if (!reportOrder.value) return
  reporting.value = true
  try {
    await reportWorkOrderComplete({ orderNo: reportOrder.value.orderNo, materialNo: reportOrder.value.materialNo, materialName: reportOrder.value.materialName, qty: reportOrder.value.completedQty || reportOrder.value.qty, workshop: reportOrder.value.workshop, line: reportOrder.value.line })
    message.success('报工成功，已更新库存'); reportVisible.value = false

onRefresh()
  } catch { message.error('报工失败') }
  finally { reporting.value = false }
}

/* ===== 条码管理 ===== */
const barcodeVisible = ref(false)
const generateVisible = ref(false)
const printVisible = ref(false)
const barcodeWorkOrder = ref(null)
const barcodeList = ref([])
const barcodeSelectedKeys = ref([])
const printItems = ref([])
const generating = ref(false)
const genForm = reactive({ qty: 1, customerSuffix: '' })
const barcodeColumns = [
  { title: '条码', dataIndex: 'barcode', width: 180 }, { title: '创建时间', dataIndex: 'createTime', width: 170 },
  { title: '打印时间', dataIndex: 'printTime', width: 170 }, { title: '上线标志', dataIndex: 'onlineFlag', width: 100 },
  { title: '下线标志', dataIndex: 'offlineFlag', width: 100 },
]
const isCustomized = computed(() => barcodeWorkOrder.value?.materialNo?.startsWith('124'))
const genMaxQty = computed(() => { if (!barcodeWorkOrder.value) return 0; return Math.max(0, barcodeWorkOrder.value.qty - barcodeList.value.length) })
async function onBarcode(record) {
  barcodeWorkOrder.value = record; barcodeSelectedKeys.value = []
  try { const res = await getAssemblyBarcodeList({ workOrder: record.orderNo, page: 1, pageSize: 999 }); barcodeList.value = res.records || []; barcodeVisible.value = true }
  catch { barcodeList.value = []; barcodeVisible.value = true }
}
function onBarcodeSelect(keys) { barcodeSelectedKeys.value = keys }
function onPrintBarcode() {
  printItems.value = barcodeList.value.filter((r) => barcodeSelectedKeys.value.includes(r.id))
  printVisible.value = true
}
function onPrintConfirm() {
  message.success(`打印 ${printItems.value.length} 个条码`)
  printVisible.value = false
}
function onGenerateBarcode() { genForm.qty = genMaxQty.value; genForm.customerSuffix = ''; generateVisible.value = true }
async function onGenerateSubmit() {
  if (genForm.qty <= 0) { message.warning('生成数量必须大于0'); return }
  generating.value = true
  try {
    await generateAssemblyBarcode({ workOrder: barcodeWorkOrder.value.orderNo, materialNo: barcodeWorkOrder.value.materialNo, materialName: barcodeWorkOrder.value.materialName, spec: barcodeWorkOrder.value.spec, line: barcodeWorkOrder.value.line, qty: genForm.qty, customerSuffix: isCustomized.value ? genForm.customerSuffix : '' })
    message.success(`成功生成 ${genForm.qty} 个条码`); generateVisible.value = false
    const res = await getAssemblyBarcodeList({ workOrder: barcodeWorkOrder.value.orderNo, page: 1, pageSize: 999 }); barcodeList.value = res.records || []
  } catch { message.error('生成条码失败') }
  finally { generating.value = false }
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
.barcode-toolbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.barcode-toolbar .barcode-summary { font-size: 14px; color: #333; }
.barcode-text { font-family: 'Courier New', monospace; font-size: 13px; letter-spacing: 1px; }
.form-hint { font-size: 12px; color: #999; margin-top: 4px; }
</style>