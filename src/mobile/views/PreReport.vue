<template>
  <div class="mobile-page">
    <!-- 筛选条件 -->
    <div class="section-card">
      <div class="section-title">筛选工单</div>
      <div class="filter-row">
        <a-select v-model:value="filterWorkshop" placeholder="车间" size="large" style="flex:1" allow-clear @change="onFilterChange">
          <a-select-option v-for="w in workshopOptions" :key="w.value" :value="w.value">{{ w.label }}</a-select-option>
        </a-select>
        <a-select v-model:value="filterSection" placeholder="工段" size="large" style="flex:1" allow-clear @change="onFilterChange">
          <a-select-option v-for="s in sectionOptions" :key="s.value" :value="s.value">{{ s.label }}</a-select-option>
        </a-select>
      </div>
      <div class="filter-row" style="margin-top:8px">
        <a-select v-model:value="filterTeam" placeholder="班组" size="large" style="flex:1" allow-clear @change="onFilterChange">
          <a-select-option v-for="t in teamOptions" :key="t.value" :value="t.value">{{ t.label }}</a-select-option>
        </a-select>
        <a-select v-model:value="filterType" placeholder="工单类型" size="large" style="flex:1" allow-clear @change="onFilterChange">
          <a-select-option value="">全部</a-select-option>
          <a-select-option value="标准生产">标准生产</a-select-option>
          <a-select-option value="返工生产">返工生产</a-select-option>
        </a-select>
      </div>
    </div>

    <!-- 工单列表 -->
    <div class="section-card">
      <div class="section-title">进行中工单 ({{ filteredOrders.length }})</div>
      <div v-if="filteredOrders.length === 0" style="text-align:center;padding:20px;color:#999">暂无进行中的工单</div>
      <div v-for="o in filteredOrders" :key="o.id" class="order-card" @click="goDetail(o)">
        <div class="order-header">
          <span class="order-no">{{ o.orderNo }}</span>
          <a-tag :color="o.orderType === '返工生产' ? 'orange' : 'blue'" size="small">{{ o.orderType }}</a-tag>
          <a-tag :color="o.status === '生产中' ? 'processing' : 'warning'" size="small">{{ o.status }}</a-tag>
        </div>
        <div class="order-body">
          <div class="order-material">{{ o.materialName }}</div>
          <div class="order-meta">{{ o.section }} · {{ o.team }} · 计划 {{ o.qty }} · 已完成 {{ o.completedQty }}</div>
        </div>
        <div class="order-footer">
          <a-progress :percent="Math.round(o.completedQty / o.qty * 100)" :stroke-color="o.completedQty >= o.qty ? '#52c41a' : '#1890ff'" size="small" style="flex:1" />
          <right-outlined style="color:#ccc;margin-left:8px" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { RightOutlined } from '@ant-design/icons-vue'
import { getPreProcessWorkOrderList } from '@/api/modules/production'

const router = useRouter()
const orders = ref([])

const filterWorkshop = ref('')
const filterSection = ref('')
const filterTeam = ref('')
const filterType = ref('')

const workshopOptions = computed(() => {
  const ws = [...new Set(orders.value.map(r => r.workshop))].filter(Boolean)
  return [{ label: '全部车间', value: '' }, ...ws.map(w => ({ label: w, value: w }))]
})

const sectionOptions = computed(() => {
  let filtered = orders.value
  if (filterWorkshop.value) filtered = filtered.filter(r => r.workshop === filterWorkshop.value)
  const secs = [...new Set(filtered.map(r => r.section))].filter(Boolean)
  return [{ label: '全部工段', value: '' }, ...secs.map(s => ({ label: s, value: s }))]
})

const teamOptions = computed(() => {
  let filtered = orders.value
  if (filterWorkshop.value) filtered = filtered.filter(r => r.workshop === filterWorkshop.value)
  if (filterSection.value) filtered = filtered.filter(r => r.section === filterSection.value)
  const teams = [...new Set(filtered.map(r => r.team))].filter(Boolean)
  return [{ label: '全部班组', value: '' }, ...teams.map(t => ({ label: t, value: t }))]
})

const filteredOrders = computed(() => {
  let list = orders.value.filter(r => r.status === '生产中' || r.status === '已发布')
  if (filterWorkshop.value) list = list.filter(r => r.workshop === filterWorkshop.value)
  if (filterSection.value) list = list.filter(r => r.section === filterSection.value)
  if (filterTeam.value) list = list.filter(r => r.team === filterTeam.value)
  if (filterType.value) list = list.filter(r => r.orderType === filterType.value)
  return list
})

function onFilterChange() {
  // 联动清空
}

function goDetail(order) {
  router.push({ path: '/mobile/pre-report-detail', query: { orderNo: order.orderNo } })
}

onMounted(async () => {
  const res = await getPreProcessWorkOrderList()
  orders.value = res.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card {
  background: #fff; border-radius: 12px; padding: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.filter-row { display: flex; gap: 8px; }
.order-card {
  background: #fafafa; border-radius: 10px; padding: 12px; margin-bottom: 8px;
  cursor: pointer; border: 1px solid #f0f0f0; transition: all 0.2s;
}
.order-card:active { border-color: #1890ff; background: #f0f5ff; }
.order-header { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
.order-no { font-weight: 600; font-size: 13px; font-family: monospace; }
.order-body { margin-bottom: 8px; }
.order-material { font-size: 13px; color: #333; }
.order-meta { font-size: 12px; color: #999; margin-top: 2px; }
.order-footer { display: flex; align-items: center; }
</style>
