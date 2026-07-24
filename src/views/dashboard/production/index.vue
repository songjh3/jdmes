<template>
  <div class="page-container">
    <a-row :gutter="16" style="margin-bottom:16px">
      <a-col :span="6"><a-card><a-statistic title="今日计划产量" :value="stats.planQty" /><template #extra><a-tag color="blue">前工序:{{ stats.ppPlan }} / 总装:{{ stats.asmPlan }}</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="今日实际产量" :value="stats.actualQty" :value-style="{color:'#3f8600'}"/><template #extra><a-tag color="green">完成率 {{ stats.rate }}%</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="在制工单" :value="stats.running" /><template #extra><a-tag color="orange">前工序{{ stats.ppRun }} / 总装{{ stats.asmRun }}</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="今日异常" :value="stats.alertCount" :value-style="{color:stats.alertCount>0?'#cf1322':'#3f8600'}"/><template #extra><a-tag :color="stats.alertCount>0?'red':'green'">{{ stats.alertCount>0?'需处理':'正常' }}</a-tag></template></a-card></a-col>
    </a-row>
    <a-row :gutter="16" style="margin-bottom:16px">
      <a-col :span="12"><a-card title="产线实时状态" :body-style="{padding:'12px'}">
        <a-table :data-source="lineData" :columns="lineColumns" :pagination="false" size="small" row-key="line">
          <template #bodyCell="{ column, record }">
            <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status ==='运行中'?'success':record.status==='已完工'?'green':'default'">{{ record.status }}</a-tag></template>
          </template>
        </a-table>
      </a-card></a-col>
      <a-col :span="12"><a-card title="待处理异常" :body-style="{padding:'12px'}">
        <a-table :data-source="alertData" :columns="alertColumns" :pagination="false" size="small" row-key="id" />
      </a-card></a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getAndonList } from '@/api/modules/basic-data'

const ppOrders = ref([])
const asmOrders = ref([])
const andonList = ref([])

const stats = computed(() => {
  const pp = ppOrders.value
  const asm = asmOrders.value
  const ppPlan = pp.reduce((s, r) => s + (r.qty || 0), 0)
  const asmPlan = asm.reduce((s, r) => s + (r.qty || 0), 0)
  const ppActual = pp.reduce((s, r) => s + (r.completedQty || 0), 0)
  const asmActual = asm.reduce((s, r) => s + (r.completedQty || 0), 0)
  const ppRun = pp.filter(r => r.status === '生产中').length
  const asmRun = asm.filter(r => r.status === '生产中').length
  const totalPlan = ppPlan + asmPlan
  const totalActual = ppActual + asmActual
  return {
    planQty: totalPlan,
    actualQty: totalActual,
    rate: totalPlan ? Math.round(totalActual / totalPlan * 1000) / 10 : 0,
    running: ppRun + asmRun,
    ppPlan, asmPlan, ppRun, asmRun,
    alertCount: andonList.value.filter(a => a.status !== '已关闭').length,
  }
})

const lineData = computed(() => {
  const lines = {}
  ppOrders.value.forEach(r => {
    if (!lines[r.section]) lines[r.section] = { line: r.section, product: r.materialName, planQty: 0, doneQty: 0, status: '待机' }
    lines[r.section].planQty += r.qty
    lines[r.section].doneQty += r.completedQty
    if (r.status === '生产中') lines[r.section].status = '运行中'
    else if (r.status === '已完工' && lines[r.section].status !== '运行中') lines[r.section].status = '已完工'
  })
  asmOrders.value.forEach(r => {
    if (!lines[r.line]) lines[r.line] = { line: r.line, product: r.materialName, planQty: 0, doneQty: 0, status: '待机' }
    lines[r.line].planQty += r.qty
    lines[r.line].doneQty += r.completedQty
    if (r.status === '生产中') lines[r.line].status = '运行中'
    else if (r.status === '已完工' && lines[r.line].status !== '运行中') lines[r.line].status = '已完工'
  })
  return Object.values(lines).map(l => ({ ...l, speed: l.planQty ? Math.round(l.doneQty / l.planQty * 100) + '%' : '0%' }))
})

const lineColumns = [
  { title: '产线/工段', dataIndex: 'line', width: 120 }, { title: '当前生产', dataIndex: 'product', width: 150 },
  { title: '计划', dataIndex: 'planQty', width: 60 }, { title: '完成', dataIndex: 'doneQty', width: 60 },
  { title: '状态', dataIndex: 'status', width: 80 }, { title: '效率', dataIndex: 'speed', width: 60 },
]

const alertData = computed(() => andonList.value.filter(a => a.status !== '已关闭').map(a => ({
  id: a.id, type: a.callType, desc: a.description, time: a.createTime?.substring(11, 16) || '', level: '重要',
})))

const alertColumns = [
  { title: '类型', dataIndex: 'type', width: 60 }, { title: '描述', dataIndex: 'desc', ellipsis: true },
  { title: '时间', dataIndex: 'time', width: 70 }, { title: '级别', dataIndex: 'level', width: 60 },
]

onMounted(async () => {
  const [ppRes, asmRes, andonRes] = await Promise.all([
    getPreProcessWorkOrderList(),
    getAssemblyWorkOrderList(),
    getAndonList(),
  ])
  ppOrders.value = ppRes.records || []
  asmOrders.value = asmRes.records || []
  andonList.value = andonRes.records || []
})
</script>
