<template>
  <div class="mobile-page">
    <!-- 工单信息卡片 -->
    <div class="section-card order-card">
      <div class="order-header">
        <span class="order-no">{{ order.orderNo }}</span>
        <a-tag :color="order.orderType === '返工生产' ? 'orange' : 'blue'" size="small">{{ order.orderType }}</a-tag>
        <a-tag :color="order.status === '生产中' ? 'processing' : 'warning'" size="small">{{ order.status }}</a-tag>
      </div>
      <div class="order-info-grid">
        <div class="info-item"><span class="label">物料</span><span class="val">{{ order.materialName }}</span></div>
        <div class="info-item"><span class="label">物料号</span><span class="val">{{ order.materialNo }}</span></div>
        <div class="info-item"><span class="label">车间</span><span class="val">{{ order.workshop }}</span></div>
        <div class="info-item"><span class="label">工段</span><span class="val">{{ order.section }}</span></div>
        <div class="info-item"><span class="label">班组</span><span class="val">{{ order.team }}</span></div>
        <div class="info-item"><span class="label">计划数量</span><span class="val" style="font-weight:600">{{ order.qty }}</span></div>
        <div class="info-item"><span class="label">已完成</span><span class="val" style="color:#52c41a;font-weight:600">{{ order.completedQty }}</span></div>
        <div class="info-item"><span class="label">剩余</span><span class="val" style="color:#ff4d4f;font-weight:600">{{ order.qty - order.completedQty }}</span></div>
      </div>
      <a-progress :percent="Math.round(order.completedQty / order.qty * 100)" :stroke-color="order.completedQty >= order.qty ? '#52c41a' : '#1890ff'" style="margin-top:12px" />
    </div>

    <!-- 报工按钮 -->
    <a-button v-if="order.completedQty < order.qty" type="primary" block size="large" @click="showReportModal = true" style="height:48px;font-size:16px">
      <form-outlined /> 新增报工
    </a-button>
    <a-alert v-else type="success" message="该工单已全部完工" show-icon style="margin-bottom:12px" />

    <!-- 历史报工记录 -->
    <div class="section-card">
      <div class="section-title">
        报工记录
        <a-badge :count="batchList.length" style="margin-left:8px" />
      </div>
      <div v-if="batchList.length === 0" style="text-align:center;padding:20px;color:#999">暂无报工记录</div>
      <div v-for="(b, idx) in batchList" :key="b.id" class="batch-item" :class="{ 'batch-new': idx === 0 && isNewBatch(b.id) }">
        <div class="batch-left">
          <div class="batch-no">{{ b.batchNo }}</div>
          <div class="batch-meta">{{ b.createTime }}</div>
        </div>
        <div class="batch-center">
          <div class="batch-qty">{{ b.qty }} 件</div>
          <div class="batch-meta">{{ b.printer || '未选打印机' }}</div>
        </div>
        <div class="batch-right">
          <div class="batch-operator">{{ b.operator }}</div>
          <div class="batch-meta">报工人</div>
        </div>
      </div>
    </div>

    <!-- 报工弹窗 -->
    <a-modal v-model:open="showReportModal" title="新增报工" @ok="onSubmit" :confirm-loading="submitting" :width="360">
      <div style="margin-bottom:12px">
        <a-tag color="blue" size="large">{{ order.orderNo }}</a-tag>
        <span style="margin-left:8px;font-size:13px;color:#666">{{ order.materialName }}</span>
      </div>
      <a-form layout="vertical">
        <a-form-item label="完工数量" :rules="[{ required: true }]">
          <a-input-number v-model:value="reportQty" :min="1" :max="order.qty - order.completedQty" style="width:100%" size="large" />
          <div class="field-hint">可报工最大数量：{{ order.qty - order.completedQty }}</div>
        </a-form-item>
        <a-form-item label="批号">
          <a-input :value="nextBatchNo" disabled size="large" />
        </a-form-item>
        <a-form-item label="选择打印机">
          <a-select v-model:value="selectedPrinter" placeholder="请选择打印机" size="large" style="width:100%" allow-clear>
            <a-select-option value="printer-01">打印机01 - 车间入口</a-select-option>
            <a-select-option value="printer-02">打印机02 - 工段办公室</a-select-option>
            <a-select-option value="printer-03">打印机03 - 仓库</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="操作人">
          <a-input v-model:value="operator" size="large" placeholder="请输入工号" />
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 报工成功提示 -->
    <a-modal v-model:open="successVisible" :footer="null" :closable="false" centered width="300">
      <div style="text-align:center;padding:20px 0">
        <check-circle-outlined style="font-size:64px;color:#52c41a" />
        <div style="font-size:18px;font-weight:600;margin:16px 0 8px">报工成功</div>
        <div style="color:#999;font-size:13px">批号：{{ lastBatchNo }}</div>
        <div style="color:#999;font-size:13px">数量：{{ lastQty }} 件</div>
        <a-button type="primary" block style="margin-top:20px" @click="successVisible = false">继续报工</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, FormOutlined } from '@ant-design/icons-vue'
import { getPreProcessWorkOrderList, reportWorkOrderComplete, getBatchReportList, createBatchReport } from '@/api/modules/production'

const route = useRoute()
const orderNo = route.query.orderNo || ''

const order = ref({ orderNo: '', materialNo: '', materialName: '', spec: '', qty: 0, completedQty: 0, workshop: '', section: '', team: '', orderType: '标准生产', status: '', createTime: '' })
const batchList = ref([])
const newBatchIds = ref(new Set())

const showReportModal = ref(false)
const reportQty = ref(1)
const selectedPrinter = ref('')
const operator = ref('')
const submitting = ref(false)
const successVisible = ref(false)
const lastBatchNo = ref('')
const lastQty = ref(0)

const nextBatchNo = computed(() => {
  const seq = String(batchList.value.length + 1).padStart(3, '0')
  return `${orderNo}-${seq}`
})

function isNewBatch(id) {
  return newBatchIds.value.has(id)
}

async function loadOrder() {
  const res = await getPreProcessWorkOrderList({ orderNo })
  const found = (res.records || []).find(r => r.orderNo === orderNo)
  if (found) Object.assign(order.value, found)
}

async function loadBatchList() {
  const res = await getBatchReportList({ orderNo })
  batchList.value = res.records || []
}

async function onSubmit() {
  if (!reportQty.value || reportQty.value <= 0) { message.warning('请输入报工数量'); return }
  if (reportQty.value > order.value.qty - order.value.completedQty) { message.warning('数量超过剩余'); return }
  if (!operator.value) { message.warning('请输入操作人'); return }
  submitting.value = true
  try {
    const bn = nextBatchNo.value
    // 写入库存
    await reportWorkOrderComplete({
      orderNo: order.value.orderNo,
      materialNo: order.value.materialNo,
      materialName: order.value.materialName,
      qty: reportQty.value,
      workshop: order.value.workshop,
      batchNo: bn,
    })
    // 写入批次记录
    await createBatchReport({
      batchNo: bn,
      orderNo: order.value.orderNo,
      materialNo: order.value.materialNo,
      materialName: order.value.materialName,
      qty: reportQty.value,
      printer: selectedPrinter.value || '',
      operator: operator.value,
      workshop: order.value.workshop,
      section: order.value.section,
      team: order.value.team,
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    lastBatchNo.value = bn
    lastQty.value = reportQty.value
    showReportModal.value = false
    successVisible.value = true
    // 刷新数据
    await loadOrder()
    await loadBatchList()
    // 标记新批次
    if (batchList.value.length > 0) newBatchIds.value.add(batchList.value[0].id)
  } catch { message.error('报工失败') }
  finally { submitting.value = false }
}

onMounted(async () => {
  await loadOrder()
  await loadBatchList()
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card {
  background: #fff; border-radius: 12px; padding: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; display: flex; align-items: center; }
.order-card { border-left: 4px solid #1890ff; }
.order-header { display: flex; align-items: center; gap: 6px; margin-bottom: 12px; }
.order-no { font-weight: 700; font-size: 16px; font-family: monospace; }
.order-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; }
.info-item { display: flex; justify-content: space-between; font-size: 13px; line-height: 24px; }
.info-item .label { color: #999; }
.info-item .val { color: #333; }
.batch-item {
  display: flex; align-items: center; padding: 12px 0;
  border-bottom: 1px solid #f0f0f0; transition: background 0.3s;
}
.batch-item:last-child { border-bottom: none; }
.batch-item.batch-new { background: #f6ffed; border-radius: 8px; padding: 12px; margin-bottom: 4px; }
.batch-left { flex: 1; }
.batch-center { text-align: center; min-width: 80px; }
.batch-right { text-align: right; min-width: 60px; }
.batch-no { font-size: 13px; font-weight: 600; font-family: monospace; color: #333; }
.batch-qty { font-size: 16px; font-weight: 700; color: #1890ff; }
.batch-operator { font-size: 13px; color: #333; }
.batch-meta { font-size: 11px; color: #999; margin-top: 2px; }
.field-hint { font-size: 12px; color: #999; margin-top: 4px; }
</style>
