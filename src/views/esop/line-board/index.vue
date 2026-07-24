<template>
  <div class="page-container">
    <!-- 选择产线和工单 -->
    <a-card :bordered="false" style="margin-bottom:16px">
      <a-row :gutter="16" align="middle">
        <a-col :span="6">
          <a-form-item label="选择产线" style="margin-bottom:0">
            <a-select v-model:value="selectedLine" placeholder="请选择产线" :options="lineOptions" @change="onLineChange" size="large" style="width:100%" />
          </a-form-item>
        </a-col>
        <a-col :span="10">
          <a-form-item label="当前工单" style="margin-bottom:0">
            <a-select v-model:value="selectedOrder" placeholder="请选择工单" :options="orderOptions" @change="onOrderChange" size="large" style="width:100%" show-search />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <div v-if="currentOrder" style="display:flex;gap:12px;align-items:center">
            <a-tag color="blue" style="font-size:14px;padding:4px 12px">{{ currentOrder.materialName }}</a-tag>
            <a-tag color="green">{{ currentOrder.orderType }}</a-tag>
            <a-tag>计划: {{ currentOrder.qty }} / 已完成: {{ currentOrder.completedQty }}</a-tag>
          </div>
        </a-col>
      </a-row>
    </a-card>

    <!-- 未选择时的提示 -->
    <a-empty v-if="!selectedLine || !selectedOrder" description="请先选择产线和工单，系统将自动匹配该产品在各工位的ESOP" />

    <!-- ESOP工位卡片 -->
    <a-row v-else :gutter="[16, 16]">
      <a-col v-for="(esop, idx) in matchedEsops" :key="esop.id" :span="8">
        <a-card class="esop-card" :class="{ 'esop-general': !esop.productNo }" :bordered="true">
          <template #title>
            <div class="esop-card-header">
              <a-badge :status="esop.productNo ? 'processing' : 'default'" />
              <span class="esop-station">{{ esop.workstation }}</span>
              <a-tag v-if="esop.productNo" color="blue" size="small">产品专属</a-tag>
              <a-tag v-else color="default" size="small">通用</a-tag>
            </div>
          </template>
          <div class="esop-body">
            <div class="esop-process">{{ esop.process }}</div>
            <div class="esop-content">{{ esop.content }}</div>
            <!-- 附件列表 -->
            <div v-if="esop.fileList && esop.fileList.length > 0" class="esop-files">
              <div v-for="(file, fi) in esop.fileList" :key="fi" class="esop-file-item" @click="onPreviewFile(file)">
                <file-pdf-outlined v-if="isPdf(file.name)" style="color:#ff4d4f" />
                <file-word-outlined v-else-if="isWord(file.name)" style="color:#1890ff" />
                <img v-else-if="isImage(file.name)" :src="file.url" class="esop-file-thumb" />
                <file-outlined v-else style="color:#999" />
                <span class="esop-file-name">{{ file.name }}</span>
              </div>
            </div>
            <div class="esop-meta">
              <a-tag>{{ esop.version }}</a-tag>
              <span class="esop-update-time">更新: {{ esop.updateTime }}</span>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 匹配结果统计 -->
    <a-card v-if="selectedLine && selectedOrder && matchedEsops.length > 0" :bordered="false" style="margin-top:16px">
      <a-row :gutter="16">
        <a-col :span="6"><a-statistic title="产线工位数" :value="totalWorkstations" /></a-col>
        <a-col :span="6"><a-statistic title="已匹配ESOP" :value="matchedEsops.length" :value-style="{color:'#3f8600'}" /></a-col>
        <a-col :span="6"><a-statistic title="产品专属" :value="productSpecificCount" :value-style="{color:'#1890ff'}" /></a-col>
        <a-col :span="6"><a-statistic title="通用覆盖" :value="generalCount" /></a-col>
      </a-row>
    </a-card>

    <!-- 图片预览 -->
    <a-modal v-model:open="previewVisible" title="图片预览" :footer="null" width="800">
      <img :src="previewUrl" style="width:100%" />
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { FilePdfOutlined, FileWordOutlined, FileOutlined } from '@ant-design/icons-vue'
import { getAssemblyLineList, getAssemblyWorkOrderList, getAssemblyWorkstationList } from '@/api/modules/production'
import { getEsopByProductAndLine } from '@/api/modules/basic-data'

const selectedLine = ref('')
const selectedOrder = ref('')
const lineOptions = ref([])
const orderOptions = ref([])
const currentOrder = ref(null)
const matchedEsops = ref([])
const totalWorkstations = ref(0)

const productSpecificCount = computed(() => matchedEsops.value.filter(e => e.productNo).length)
const generalCount = computed(() => matchedEsops.value.filter(e => !e.productNo).length)

async function loadLines() {
  const res = await getAssemblyLineList({ page: 1, pageSize: 999 })
  lineOptions.value = (res.records || []).map(r => ({ label: r.name, value: r.name }))
}

async function onLineChange(line) {
  selectedOrder.value = ''
  currentOrder.value = null
  matchedEsops.value = []
  // 加载该产线的工单
  const res = await getAssemblyWorkOrderList({ status: '生产中' })
  const orders = (res.records || []).filter(r => r.line === line)
  orderOptions.value = orders.map(r => ({
    label: `${r.orderNo} - ${r.materialName} (${r.orderType})`,
    value: r.orderNo,
  }))
  // 统计工位数
  const wsRes = await getAssemblyWorkstationList({ page: 1, pageSize: 999 })
  totalWorkstations.value = (wsRes.records || []).filter(w => w.line === line).length
}

async function onOrderChange(orderNo) {
  if (!selectedLine.value || !orderNo) { matchedEsops.value = []; return }
  const orders = orderOptions.value
  currentOrder.value = null
  // 从工单列表找到当前工单
  const res = await getAssemblyWorkOrderList({ orderNo })
  const order = (res.records || []).find(r => r.orderNo === orderNo)
  if (!order) { matchedEsops.value = []; return }
  currentOrder.value = order
  // 按产品+产线匹配ESOP
  const esopRes = await getEsopByProductAndLine(order.materialNo, selectedLine.value)
  matchedEsops.value = esopRes.records || []
}

/* ===== 文件相关 ===== */
function isPdf(name) { return /\.pdf$/i.test(name) }
function isWord(name) { return /\.(doc|docx)$/i.test(name) }
function isImage(name) { return /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(name) }

const previewVisible = ref(false)
const previewUrl = ref('')
function onPreviewFile(file) {
  if (isImage(file.url)) {
    previewUrl.value = file.url
    previewVisible.value = true
  } else {
    // PDF/Word 直接下载
    const a = document.createElement('a')
    a.href = file.url
    a.download = file.name
    a.click()
  }
}

onMounted(loadLines)
</script>

<style scoped lang="less">
.esop-card {
  border-radius: 8px;
  transition: box-shadow 0.3s;
  &:hover { box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1); }
  &.esop-general { border-color: #d9d9d9; opacity: 0.85; }
}
.esop-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
}
.esop-station {
  font-weight: 600;
  font-size: 15px;
}
.esop-body {
  min-height: 120px;
}
.esop-process {
  font-size: 13px;
  color: #1890ff;
  font-weight: 500;
  margin-bottom: 8px;
}
.esop-content {
  font-size: 13px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 12px;
  white-space: pre-wrap;
}
.esop-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.esop-update-time {
  font-size: 12px;
  color: #999;
}
.esop-files {
  margin-bottom: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.esop-file-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: #f0f5ff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  color: #1890ff;
  transition: background 0.2s;
  &:hover { background: #d6e4ff; }
}
.esop-file-name {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.esop-file-thumb {
  width: 16px;
  height: 16px;
  object-fit: cover;
  border-radius: 2px;
}
</style>
