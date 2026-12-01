<template>
  <div class="page-container">
    <a-row :gutter="16" style="margin-bottom:16px">
      <a-col :span="6"><a-card><a-statistic title="总产出" :value="summary.totalOutput" /><template #extra>完成工单 {{ summary.totalOrders }} 个</template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="在产人员" :value="summary.activeWorkers" :value-style="{color:'#1890ff'}"/><template #extra>本月活跃</template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="平均良率" :value="summary.avgQuality + '%'" :value-style="{color:summary.avgQuality>=95?'#3f8600':'#faad14'}"/><template #extra>全部产品</template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="人均产出" :value="summary.avgOutput" :value-style="{color:'#3f8600'}"/><template #extra>件/人</template></a-card></a-col>
    </a-row>

    <a-card title="👷 员工产出排行" :bordered="false">
      <div style="margin-bottom:12px">
        <a-radio-group v-model:value="sortBy" button-style="solid" size="small">
          <a-radio-button value="output">按产出排序</a-radio-button>
          <a-radio-button value="quality">按良率排序</a-radio-button>
          <a-radio-button value="efficiency">按效率排序</a-radio-button>
        </a-radio-group>
      </div>

      <a-table :data-source="sortedPerf" :columns="perfColumns" :pagination="{pageSize:15}" size="middle" row-key="worker">
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.dataIndex === 'rank'">
            <div class="rank-badge" :class="'rank-' + Math.min(index + 1, 3)">{{ index + 1 }}</div>
          </template>
          <template v-if="column.dataIndex === 'output'">
            <div class="output-cell">
              <a-progress :percent="Math.min(record.output / maxOutput * 100, 100)" size="small" :show-info="false" :stroke-color="index < 3 ? ['#ff4d4f','#faad14','#1890ff'][index] : '#52c41a'" />
              <span class="output-num">{{ record.output }}</span>
            </div>
          </template>
          <template v-if="column.dataIndex === 'qualityRate'">
            <a-tag :color="record.qualityRate >= 98 ? 'success' : record.qualityRate >= 90 ? 'warning' : 'error'" style="font-size:13px">{{ record.qualityRate }}%</a-tag>
          </template>
          <template v-if="column.dataIndex === 'efficiency'">
            <a-progress :percent="record.efficiency" size="small" :stroke-color="record.efficiency >= 100 ? '#52c41a' : '#faad14'" style="width:80px" :format="() => record.efficiency + '%'" />
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'

const sortBy = ref('output')
const ppOrders = ref([])
const asmOrders = ref([])

const allOrders = computed(() => {
  const pp = (ppOrders.value || []).map(r => ({ ...r, _type: '前工序' }))
  const asm = (asmOrders.value || []).map(r => ({ ...r, _type: '总装' }))
  return [...pp, ...asm]
})

const workerNames = ['张建国', '李建国', '王建国', '赵建国', '钱晓明', '孙卫国', '周志强', '吴海峰', '郑伟', '陈思远']

// 模拟员工数据：从工单数据中按固定规则分配
const perfData = computed(() => {
  const map = {}
  allOrders.value.forEach((r, idx) => {
    const worker = workerNames[idx % workerNames.length]
    if (!map[worker]) map[worker] = { worker, output: 0, orders: 0, passQty: 0, totalTime: 0 }
    const qty = r.completedQty || 0
    map[worker].output += qty
    map[worker].orders += 1
    // 模拟良率: 92%-100%
    const yieldRate = 0.92 + (idx % 10) * 0.008
    map[worker].passQty += Math.round(qty * yieldRate)
    // 模拟工时: 每件约3-8分钟
    map[worker].totalTime += qty * (3 + (idx % 6))
  })
  return Object.values(map).map(w => ({
    ...w,
    qualityRate: w.output ? +((w.passQty / w.output * 100).toFixed(1)) : 100,
    efficiency: w.output ? Math.min(Math.round(w.output / (w.totalTime / 60) * 10), 150) : 0,
  }))
})

const sortedPerf = computed(() => {
  const list = [...perfData.value]
  if (sortBy.value === 'output') list.sort((a, b) => b.output - a.output)
  else if (sortBy.value === 'quality') list.sort((a, b) => b.qualityRate - a.qualityRate)
  else if (sortBy.value === 'efficiency') list.sort((a, b) => b.efficiency - a.efficiency)
  return list
})
const maxOutput = computed(() => Math.max(...perfData.value.map(w => w.output), 1))
const summary = computed(() => {
  const totalOutput = perfData.value.reduce((s, w) => s + w.output, 0)
  const totalOrders = perfData.value.reduce((s, w) => s + w.orders, 0)
  const activeWorkers = perfData.value.filter(w => w.output > 0).length
  const avgQuality = perfData.value.length ? +(perfData.value.reduce((s, w) => s + w.qualityRate, 0) / perfData.value.length).toFixed(1) : 0
  const avgOutput = activeWorkers ? Math.round(totalOutput / activeWorkers) : 0
  return { totalOutput, totalOrders, activeWorkers, avgQuality, avgOutput }
})

const perfColumns = [
  { title: '排名', dataIndex: 'rank', width: 65 },
  { title: '操作人', dataIndex: 'worker', width: 100 },
  { title: '产出数量', dataIndex: 'output', width: 170 },
  { title: '完成工单', dataIndex: 'orders', width: 80 },
  { title: '良率', dataIndex: 'qualityRate', width: 80 },
  { title: '效率', dataIndex: 'efficiency', width: 120 },
]

onMounted(async () => {
  const [ppRes, asmRes] = await Promise.all([getPreProcessWorkOrderList(), getAssemblyWorkOrderList()])
  ppOrders.value = ppRes.records || []
  asmOrders.value = asmRes.records || []
})
</script>

<style scoped>
.rank-badge {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px;
  background: #f5f5f5; color: #666;
}
.rank-1 { background: #fff1f0; color: #ff4d4f; }
.rank-2 { background: #fff7e6; color: #faad14; }
.rank-3 { background: #e6f7ff; color: #1890ff; }

.output-cell { display: flex; align-items: center; gap: 8px; }
.output-cell :deep(.ant-progress) { flex: 1; min-width: 0; margin: 0; }
.output-num { flex: 0 0 auto; min-width: 44px; text-align: right; font-variant-numeric: tabular-nums; font-weight: 500; color: #1f2937; }
</style>
