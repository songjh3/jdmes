<template>
  <div class="page-container">
    <a-card class="table-card" :bordered="false">
      <div class="spc-toolbar">
        <span class="spc-label">产品/检验项目：</span>
        <a-select v-model:value="selectedKey" :options="spcOptions" placeholder="请选择产品与检验项目" style="width: 340px" show-search option-filter-prop="label" @change="onSelect" />
      </div>
      <a-row :gutter="16" style="margin: 16px 0">
        <a-col :span="4"><a-statistic title="样本数" :value="stats.n" /></a-col>
        <a-col :span="4"><a-statistic title="均值(CL)" :value="stats.mean" :precision="2" /></a-col>
        <a-col :span="4"><a-statistic title="标准差σ" :value="stats.sigma" :precision="2" /></a-col>
        <a-col :span="4"><a-statistic title="CP" :value="stats.cp" :precision="2" /></a-col>
        <a-col :span="4"><a-statistic title="CPK" :value="stats.cpk" :precision="2" /></a-col>
        <a-col :span="4"><a-statistic title="超标点数" :value="stats.outCount" /></a-col>
      </a-row>
      <div v-if="current" ref="chartRef" style="height: 420px; width: 100%"></div>
      <a-empty v-else description="请选择产品与检验项目查看控制图" style="margin: 60px 0" />
    </a-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { getSpcDataList } from '@/api/modules/quality'

const spcOptions = ref([])
const spcData = ref([])
const selectedKey = ref('')
const current = ref(null)
const chartRef = ref(null)
let chart = null
const stats = ref({ n: 0, mean: 0, sigma: 0, cp: 0, cpk: 0, outCount: 0 })

function calcStats(data) {
  const values = data.points.map(p => p.value)
  const n = values.length
  const mean = values.reduce((s, v) => s + v, 0) / n
  const sigma = Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / n)
  const usl = data.specMax, lsl = data.specMin
  return {
    n, mean, sigma,
    cp: (usl - lsl) / (6 * sigma),
    cpk: Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma)),
    outCount: values.filter(v => v > usl || v < lsl).length,
    usl, lsl, ucl: mean + 3 * sigma, lcl: mean - 3 * sigma,
  }
}

function renderChart() {
  if (!current.value || !chartRef.value) return
  const s = calcStats(current.value)
  stats.value = s
  chart = chart || echarts.init(chartRef.value)
  chart.setOption({
    title: { text: `${current.value.materialName} - ${current.value.project}（${current.value.unit || ''}）`, left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { top: 60, left: 70, right: 40, bottom: 40 },
    xAxis: { type: 'category', data: current.value.points.map(p => `批${p.batch}`) },
    yAxis: { type: 'value', scale: true },
    series: [{
      type: 'line', data: current.value.points.map(p => p.value), name: '实测值', smooth: true,
      markLine: {
        symbol: 'none',
        data: [
          { yAxis: s.mean, name: 'CL', lineStyle: { color: '#52c41a', width: 2 } },
          { yAxis: s.ucl, name: 'UCL', lineStyle: { color: '#ff4d4f', type: 'dashed' } },
          { yAxis: s.lcl, name: 'LCL', lineStyle: { color: '#ff4d4f', type: 'dashed' } },
          { yAxis: s.usl, name: 'USL', lineStyle: { color: '#faad14', type: 'dotted' } },
          { yAxis: s.lsl, name: 'LSL', lineStyle: { color: '#faad14', type: 'dotted' } },
        ],
      },
    }],
  })
}

function onSelect(key) {
  current.value = spcData.value.find(d => `${d.materialNo}|${d.project}` === key) || null
  nextTick(() => renderChart())
}

function onResize() { chart && chart.resize() }

onMounted(async () => {
  const res = await getSpcDataList({ page: 1, pageSize: 999 })
  spcData.value = res.records || []
  spcOptions.value = spcData.value.map(d => ({ value: `${d.materialNo}|${d.project}`, label: `${d.materialNo} - ${d.materialName} - ${d.project}` }))
  if (spcData.value.length) onSelect(spcOptions.value[0].value)
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', onResize)
  chart && chart.dispose()
  chart = null
})
</script>

<style scoped>
.spc-toolbar { display: flex; align-items: center; gap: 8px; }
.spc-label { font-size: 14px; font-weight: 600; }
</style>
