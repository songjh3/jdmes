<template>
  <div class="page-container dash-cockpit">
    <!-- 1. 今日核心指标 -->
    <div class="dk-section-title">今日核心指标 <span class="dk-section-sub">数据实时汇总</span></div>
    <div class="dk-kpi-grid">
      <div class="dk-kpi" v-for="kpi in kpis" :key="kpi.label">
        <div class="dk-kpi-label">
          {{ kpi.label }}
          <a-tooltip v-if="kpi.tip" :title="kpi.tip" placement="top">
            <QuestionCircleOutlined class="dk-kpi-help" />
          </a-tooltip>
        </div>
        <div class="dk-kpi-value" :style="{ color: kpi.color }">{{ kpi.value }}</div>
        <div class="dk-kpi-sub">{{ kpi.sub }}</div>
        <div class="dk-kpi-spark"><i :style="{ width: kpi.pct + '%', background: kpi.color }"></i></div>
      </div>
    </div>

    <!-- 2. 产线实时状态 + 安灯异常 -->
    <div class="dk-row dk-row--main">
      <div class="dk-panel">
        <div class="dk-panel-head"><h3>产线实时状态</h3><a-tag color="blue" size="small">实时</a-tag></div>
        <div class="dk-panel-body dk-panel-body--flush">
          <table class="dk-table">
            <thead><tr><th>产线 / 工段</th><th>当前生产</th><th class="ta-r">计划</th><th class="ta-r">完成</th><th style="width:150px">达成率</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="line in lineData" :key="line.name">
                <td class="dk-name">{{ line.name }}</td>
                <td>{{ line.product }}</td>
                <td class="ta-r">{{ line.planQty }}</td>
                <td class="ta-r">{{ line.doneQty }}</td>
                <td>
                  <div class="dk-progress">
                    <div class="dk-progress-bar"><i :style="{ width: Math.min(line.rate, 100) + '%', background: rateColor(line.rate) }"></i></div>
                    <span class="dk-progress-num">{{ line.rate }}%</span>
                  </div>
                </td>
                <td><a-tag :color="line.status === '运行中' ? 'success' : line.status === '已完工' ? 'blue' : 'default'">{{ line.status }}</a-tag></td>
              </tr>
            </tbody>
          </table>
          <a-empty v-if="lineData.length === 0" :image-style="{ height: '48px' }" description="暂无产线数据" />
        </div>
      </div>

      <div class="dk-panel">
        <div class="dk-panel-head"><h3>安灯 / 异常实时</h3><a-tag :color="alertCount > 0 ? 'red' : 'green'" size="small">{{ alertCount }} 待处理</a-tag></div>
        <div class="dk-panel-body dk-panel-body--alerts">
          <div class="dk-alert" v-for="a in alertData" :key="a.id">
            <span class="dk-alert-dot" :class="a.level === '紧急' ? 'is-urgent' : 'is-normal'"></span>
            <div class="dk-alert-main">
              <div class="dk-alert-title">{{ a.title }}</div>
              <div class="dk-alert-meta">{{ a.type }} · {{ a.createTime ? a.createTime.slice(5, 16) : '' }} · {{ a.status }}</div>
            </div>
            <a-tag :color="a.level === '紧急' ? 'red' : 'orange'" size="small">{{ a.level }}</a-tag>
          </div>
          <a-empty v-if="alertData.length === 0" :image-style="{ height: '48px' }" description="暂无异常" />
        </div>
      </div>
    </div>

    <!-- 3. 待处理工单 + 设备状态 -->
    <div class="dk-row">
      <div class="dk-panel">
        <div class="dk-panel-head"><h3>待处理工单</h3><a-tag color="orange" size="small">{{ pendingOrders.length }} 张</a-tag></div>
        <div class="dk-panel-body dk-panel-body--flush">
          <table class="dk-table">
            <thead><tr><th>工单号</th><th>物料</th><th class="ta-r">数量</th><th>类型</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="item in pendingOrders" :key="item.orderNo">
                <td class="dk-mono">{{ item.orderNo }}</td>
                <td>{{ item.materialName }}</td>
                <td class="ta-r">{{ item.qty }}</td>
                <td><a-tag :color="item.orderType === '返工生产' ? 'orange' : 'blue'" size="small">{{ item.orderType }}</a-tag></td>
                <td><StatusTag :status="item.status" /></td>
              </tr>
            </tbody>
          </table>
          <a-empty v-if="pendingOrders.length === 0" :image-style="{ height: '48px' }" description="暂无待处理工单" />
        </div>
      </div>

      <div class="dk-panel">
        <div class="dk-panel-head"><h3>设备状态</h3><a-tag color="green" size="small">运行率 {{ equipRate }}%</a-tag></div>
        <div class="dk-panel-body">
          <div class="dk-equip-summary">
            <span><i class="dk-dot is-run"></i>运行 <b>{{ equipStat.running }}</b></span>
            <span><i class="dk-dot is-idle"></i>待机 <b>{{ equipStat.idle }}</b></span>
            <span><i class="dk-dot is-fix"></i>维修 <b>{{ equipStat.repair }}</b></span>
          </div>
          <div class="dk-equip-list">
            <div class="dk-equip-item" v-for="eq in equipData" :key="eq.code">
              <span class="dk-equip-name">{{ eq.name }}</span>
              <a-tag :color="eq.status === '运行中' ? 'success' : eq.status === '维修中' ? 'error' : 'default'" size="small">{{ eq.status }}</a-tag>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. 移动端快捷入口（收起） -->
    <div class="dk-fold">
      <div class="dk-fold-head" @click="mobileExpanded = !mobileExpanded">
        <span><scan-outlined /> 移动端工位快捷入口（6）</span>
        <span>{{ mobileExpanded ? '收起 ∧' : '展开 ∨' }}</span>
      </div>
      <div v-if="mobileExpanded" class="dk-fold-body">
        <div class="dk-entry" v-for="m in mobileEntries" :key="m.name" @click="openMobile(m.path)">
          <div class="dk-entry-icon" :style="{ background: m.color }"><component :is="m.icon" /></div>
          <div class="dk-entry-info"><div class="dk-entry-name">{{ m.name }}</div><div class="dk-entry-desc">{{ m.desc }}</div></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  AppstoreOutlined, ThunderboltOutlined, CheckCircleOutlined, AlertOutlined,
  DatabaseOutlined, ScanOutlined, FormOutlined, ToolOutlined, SearchOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons-vue'
import StatusTag from '@/components/StatusTag.vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getEquipmentList } from '@/api/modules/equipment'
import { getAlertList } from '@/api/modules/basic-data'
import { getIncomingInspectionList, getProcessInspectionList, getOqcInspectionList } from '@/api/modules/quality'

const mobileExpanded = ref(false)
function openMobile(path) { window.open(`#${path}`, '_blank') }
const mobileEntries = [
  { name: '前工序报工', desc: '扫码报工，实时录入产量', path: '/mobile/pre-report', icon: FormOutlined, color: '#1890ff' },
  { name: '总装过站', desc: '扫码过站，记录生产流转', path: '/mobile/asm-station', icon: ScanOutlined, color: '#52c41a' },
  { name: '质检报检', desc: '现场检验，结果实时上报', path: '/mobile/quality-check', icon: CheckCircleOutlined, color: '#13c2c2' },
  { name: '安灯呼叫', desc: '异常呼叫，快速响应处理', path: '/mobile/andon-call', icon: AlertOutlined, color: '#ff4d4f' },
  { name: '设备点检', desc: '逐项点检，设备状态掌控', path: '/mobile/equipment-check', icon: ToolOutlined, color: '#2f54eb' },
  { name: '产品追溯', desc: '扫码追溯，生产全链路查询', path: '/mobile/traceability', icon: SearchOutlined, color: '#eb2f96' },
]

const ppOrders = ref([])
const asmOrders = ref([])
const equipList = ref([])
const alertList = ref([])
const iqcList = ref([])
const pqcList = ref([])
const oqcList = ref([])

const allOrders = computed(() => [...ppOrders.value, ...asmOrders.value])
const allInspect = computed(() => [...iqcList.value, ...pqcList.value, ...oqcList.value])

const stats = computed(() => {
  const orders = allOrders.value
  const totalPlan = orders.reduce((s, r) => s + (Number(r.qty) || 0), 0)
  const totalDone = orders.reduce((s, r) => s + (Number(r.completedQty) || 0), 0)
  const achieveRate = totalPlan ? Math.round(totalDone / totalPlan * 1000) / 10 : 0
  const eq = equipList.value
  const totalEquip = eq.length
  const runningEquip = eq.filter(e => e.status === '运行中').length
  const equipRate = totalEquip ? Math.round(runningEquip / totalEquip * 1000) / 10 : 0
  const inspect = allInspect.value
  const passCount = inspect.filter(i => i.checkResult === '合格' || i.result === '合格').length
  const qualityRate = inspect.length ? Math.round(passCount / inspect.length * 1000) / 10 : 0
  const runningOrders = orders.filter(r => r.status === '生产中').length
  const wipQty = orders.filter(r => r.status === '生产中').reduce((s, r) => s + Math.max(0, (Number(r.qty) || 0) - (Number(r.completedQty) || 0)), 0)
  const alertCount = alertList.value.filter(a => a.status === '未处理').length
  const andonCount = alertList.value.filter(a => a.status === '未处理' && a.type === '安灯').length
  // OEE 近似：可用率(设备运行率) × 性能(计划达成率) × 质量(直通率)
  const oee = Math.round(equipRate * achieveRate * qualityRate / 10000) / 10
  return { achieveRate, equipRate, qualityRate, runningEquip, totalEquip, passCount, totalInspect: inspect.length, runningOrders, wipQty, alertCount, andonCount, oee }
})

const kpis = computed(() => {
  const s = stats.value
  return [
    { label: '计划达成率', value: s.achieveRate + '%', sub: '完成 / 计划产量', color: s.achieveRate >= 90 ? '#52c41a' : '#faad14', pct: Math.min(s.achieveRate, 100) },
    { label: 'OEE 设备效率', value: s.oee + '%', sub: '可用率 × 性能 × 质量', color: s.oee >= 75 ? '#1890ff' : '#faad14', pct: Math.min(s.oee, 100), tip: 'OEE（设备综合效率）= 可用率 × 性能 × 质量，指设备真正产出合格品的有效时间占比。本系统口径：可用率＝运行设备占比，性能＝计划达成率，质量＝一次检验合格率。制造业通常把 85% 以上视为优秀水平。' },
    { label: '直通率 FPY', value: s.qualityRate + '%', sub: '一次检验合格', color: s.qualityRate >= 95 ? '#13c2c2' : '#faad14', pct: Math.min(s.qualityRate, 100) },
    { label: '在制品 WIP', value: s.wipQty.toLocaleString(), sub: `生产中 ${s.runningOrders} 张工单`, color: '#722ed1', pct: Math.min(s.runningOrders * 8, 100) },
    { label: '待处理异常', value: s.alertCount, sub: `安灯 ${s.andonCount} / 预警 ${s.alertCount - s.andonCount}`, color: s.alertCount > 0 ? '#ff4d4f' : '#52c41a', pct: Math.min(s.alertCount * 12, 100) },
  ]
})

function rateColor(rate) { return rate >= 90 ? '#52c41a' : rate >= 70 ? '#faad14' : '#ff4d4f' }

const lineData = computed(() => {
  const lines = {}
  allOrders.value.forEach(r => {
    const key = r.section || r.line || r.workshop
    if (!key) return
    if (!lines[key]) lines[key] = { name: key, product: r.materialName, planQty: 0, doneQty: 0, status: '待机' }
    lines[key].planQty += Number(r.qty) || 0
    lines[key].doneQty += Number(r.completedQty) || 0
    if (r.status === '生产中') lines[key].status = '运行中'
    else if (r.status === '已完工' && lines[key].status !== '运行中') lines[key].status = '已完工'
  })
  return Object.values(lines).map(l => ({ ...l, rate: l.planQty ? Math.round(l.doneQty / l.planQty * 100) : 0 }))
})

const pendingOrders = computed(() => allOrders.value.filter(r => ['待派工', '已发布', '生产中'].includes(r.status)).slice(0, 6))
const alertData = computed(() => alertList.value.filter(a => a.status === '未处理').slice(0, 6))
const alertCount = computed(() => alertList.value.filter(a => a.status === '未处理').length)
const equipData = computed(() => equipList.value.slice(0, 6))
const equipRate = computed(() => stats.value.equipRate)
const equipStat = computed(() => {
  const eq = equipList.value
  return {
    running: eq.filter(e => e.status === '运行中').length,
    idle: eq.filter(e => e.status === '待机' || e.status === '空闲').length,
    repair: eq.filter(e => e.status === '维修中' || e.status === '维修').length,
  }
})

onMounted(async () => {
  const [ppRes, asmRes, eqRes, alertRes, iqcRes, pqcRes, oqcRes] = await Promise.all([
    getPreProcessWorkOrderList(), getAssemblyWorkOrderList(), getEquipmentList(),
    getAlertList(), getIncomingInspectionList(), getProcessInspectionList(), getOqcInspectionList(),
  ])
  ppOrders.value = ppRes.records || []
  asmOrders.value = asmRes.records || []
  equipList.value = eqRes.records || []
  alertList.value = alertRes.records || []
  iqcList.value = iqcRes.records || []
  pqcList.value = pqcRes.records || []
  oqcList.value = oqcRes.records || []
})
</script>

<style scoped lang="less">
.dash-cockpit { background: #f5f5f5; padding: 16px; min-height: calc(100vh - 64px); }
.dk-section-title { font-size: 15px; font-weight: 600; color: #1f2937; margin-bottom: 12px; display: flex; align-items: center; gap: 10px; }
.dk-section-sub { font-size: 12px; font-weight: 400; color: #8c8c8c; }

.dk-kpi-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 16px; }
.dk-kpi { background: #fff; border-radius: 8px; padding: 16px 18px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); position: relative; overflow: hidden; }
.dk-kpi::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: #e8e8e8; }
.dk-kpi-label { font-size: 12px; color: #8c8c8c; }
.dk-kpi-help { margin-left: 4px; font-size: 12px; color: #bfbfbf; cursor: help; vertical-align: middle; }
:deep(.dk-kpi-help:hover) { color: #1890ff; }
.dk-kpi-value { font-size: 28px; font-weight: 700; line-height: 1.3; margin: 4px 0 2px; }
.dk-kpi-sub { font-size: 11px; color: #a6a6a6; }
.dk-kpi-spark { height: 3px; background: #f0f0f0; border-radius: 2px; margin-top: 12px; overflow: hidden; }
.dk-kpi-spark i { display: block; height: 100%; border-radius: 2px; }

.dk-row { display: grid; gap: 12px; margin-bottom: 16px; }
.dk-row--main { grid-template-columns: 2fr 1fr; }
.dk-row:not(.dk-row--main) { grid-template-columns: 1fr 1fr; }
.dk-panel { background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); overflow: hidden; min-width: 0; }
.dk-panel-head { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px 10px; h3 { margin: 0; font-size: 15px; font-weight: 600; color: #1f2937; } }
.dk-panel-body { padding: 6px 18px 16px; }
.dk-panel-body--flush { padding: 0; }
.dk-panel-body--alerts { padding-top: 0; max-height: 268px; overflow-y: auto; }

.dk-table { width: 100%; border-collapse: collapse; font-size: 13px;
  th { background: #fafafa; padding: 9px 12px; text-align: left; font-weight: 500; color: #8c8c8c; border-bottom: 1px solid #f0f0f0; white-space: nowrap; }
  td { padding: 9px 12px; border-bottom: 1px solid #f0f0f0; color: #333; }
  tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: #f5faff; }
}
.ta-r { text-align: right; }
.dk-name { font-weight: 500; color: #1f2937; }
.dk-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }
.dk-progress { display: flex; align-items: center; gap: 8px; }
.dk-progress-bar { flex: 1; height: 6px; background: #f0f0f0; border-radius: 3px; overflow: hidden; }
.dk-progress-bar i { display: block; height: 100%; border-radius: 3px; }
.dk-progress-num { font-size: 12px; color: #8c8c8c; min-width: 34px; text-align: right; }

.dk-alert { display: flex; align-items: flex-start; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
.dk-alert:last-child { border-bottom: none; }
.dk-alert-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 5px; flex-shrink: 0; &.is-urgent { background: #ff4d4f; } &.is-normal { background: #faad14; } }
.dk-alert-main { flex: 1; min-width: 0; }
.dk-alert-title { font-size: 13px; color: #1f2937; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dk-alert-meta { font-size: 11px; color: #a6a6a6; margin-top: 2px; }

.dk-equip-summary { display: flex; gap: 20px; padding: 4px 0 12px; font-size: 12px; color: #8c8c8c;
  b { color: #1f2937; font-weight: 600; margin-left: 2px; }
  span { display: flex; align-items: center; gap: 5px; }
}
.dk-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; &.is-run { background: #52c41a; } &.is-idle { background: #d9d9d9; } &.is-fix { background: #ff4d4f; } }
.dk-equip-list { max-height: 200px; overflow-y: auto; }
.dk-equip-item { display: flex; justify-content: space-between; align-items: center; padding: 7px 0; border-bottom: 1px solid #f0f0f0; font-size: 13px; }
.dk-equip-item:last-child { border-bottom: none; }
.dk-equip-name { color: #333; }

.dk-fold { background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.dk-fold-head { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; cursor: pointer; font-size: 13px; color: #595959; user-select: none; }
.dk-fold-head:hover { color: #1890ff; }
.dk-fold-body { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 0 18px 16px; }
.dk-entry { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; cursor: pointer; transition: background .2s; }
.dk-entry:hover { background: #f0f5ff; }
.dk-entry-icon { width: 38px; height: 38px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 17px; color: #fff; flex-shrink: 0; }
.dk-entry-info { min-width: 0; }
.dk-entry-name { font-size: 13px; font-weight: 500; color: #1f2937; }
.dk-entry-desc { font-size: 11px; color: #a6a6a6; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

@media (max-width: 1400px) {
  .dk-kpi-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 1000px) {
  .dk-kpi-grid { grid-template-columns: repeat(2, 1fr); }
  .dk-row--main, .dk-row:not(.dk-row--main) { grid-template-columns: 1fr; }
  .dk-fold-body { grid-template-columns: repeat(2, 1fr); }
}
</style>
