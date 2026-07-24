<template>
  <div class="page-container">
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #1890ff, #096dd9)"><appstore-outlined /></div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.totalOrders }}</div>
          <div class="stat-label">工单总数</div>
          <div class="stat-trend up">生产中 {{ stats.runningOrders }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #52c41a, #389e0d)"><thunderbolt-outlined /></div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.equipRate }}%</div>
          <div class="stat-label">设备运行率</div>
          <div class="stat-trend up">{{ stats.runningEquip }}/{{ stats.totalEquip }} 台</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #faad14, #d48806)"><check-circle-outlined /></div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.qualityRate }}%</div>
          <div class="stat-label">产品良率</div>
          <div class="stat-trend up">合格 {{ stats.passCount }} / 总检 {{ stats.totalInspect }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #ff4d4f, #cf1322)"><alert-outlined /></div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.alertCount }}</div>
          <div class="stat-label">待处理预警</div>
          <div class="stat-trend" :class="stats.alertCount > 0 ? 'down' : 'up'">{{ stats.alertCount > 0 ? '需处理' : '正常' }}</div>
        </div>
      </div>
    </div>

    <!-- 移动端快捷入口 -->
    <div class="mobile-entry-section">
      <div class="mobile-entry-header">
        <span><scan-outlined /> 移动端工位</span>
        <a href="#/mobile" target="_blank" class="mobile-entry-btn">
          进入移动工位 <right-outlined />
        </a>
      </div>
      <div class="mobile-entry-grid">
        <div class="mobile-entry-item" @click="openMobile('/mobile/pre-report')">
          <div class="me-icon" style="background:linear-gradient(135deg,#1890ff,#096dd9)">
            <form-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">前工序报工</div>
            <div class="me-desc">扫码报工，实时录入产量</div>
          </div>
        </div>
        <div class="mobile-entry-item" @click="openMobile('/mobile/asm-station')">
          <div class="me-icon" style="background:linear-gradient(135deg,#52c41a,#389e0d)">
            <scan-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">总装过站</div>
            <div class="me-desc">扫码过站，记录生产流转</div>
          </div>
        </div>
        <div class="mobile-entry-item" @click="openMobile('/mobile/quality-check')">
          <div class="me-icon" style="background:linear-gradient(135deg,#13c2c2,#006d75)">
            <check-circle-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">质检报检</div>
            <div class="me-desc">现场检验，结果实时上报</div>
          </div>
        </div>
        <div class="mobile-entry-item" @click="openMobile('/mobile/andon-call')">
          <div class="me-icon" style="background:linear-gradient(135deg,#ff4d4f,#cf1322)">
            <alert-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">安灯呼叫</div>
            <div class="me-desc">异常呼叫，快速响应处理</div>
          </div>
        </div>
        <div class="mobile-entry-item" @click="openMobile('/mobile/equipment-check')">
          <div class="me-icon" style="background:linear-gradient(135deg,#2f54eb,#1d39c4)">
            <tool-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">设备点检</div>
            <div class="me-desc">逐项点检，设备状态掌控</div>
          </div>
        </div>
        <div class="mobile-entry-item" @click="openMobile('/mobile/traceability')">
          <div class="me-icon" style="background:linear-gradient(135deg,#eb2f96,#9254de)">
            <search-outlined />
          </div>
          <div class="me-info">
            <div class="me-name">产品追溯</div>
            <div class="me-desc">扫码追溯，生产全链路查询</div>
          </div>
        </div>
      </div>
    </div>

    <div class="dashboard-row">
      <div class="chart-panel">
        <div class="panel-header"><h3>产线实时状态</h3></div>
        <div class="panel-body" style="padding:0">
          <table class="mini-table">
            <thead><tr><th>产线/工段</th><th>当前生产</th><th>计划</th><th>完成</th><th>效率</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="line in lineData" :key="line.name">
                <td>{{ line.name }}</td><td>{{ line.product }}</td><td>{{ line.planQty }}</td><td>{{ line.doneQty }}</td>
                <td>{{ line.rate }}%</td>
                <td><a-tag :color="line.status==='运行中'?'success':line.status==='已完工'?'green':'default'">{{ line.status }}</a-tag></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="chart-panel">
        <div class="panel-header"><h3>待处理工单</h3></div>
        <div class="panel-body" style="padding:0">
          <table class="mini-table">
            <thead><tr><th>工单号</th><th>物料</th><th>数量</th><th>类型</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="item in pendingOrders" :key="item.orderNo">
                <td>{{ item.orderNo }}</td><td>{{ item.materialName }}</td><td>{{ item.qty }}</td>
                <td><a-tag :color="item.orderType==='返工生产'?'orange':'blue'" size="small">{{ item.orderType }}</a-tag></td>
                <td><StatusTag :status="item.status" /></td>
              </tr>
            </tbody>
          </table>
          <a-empty v-if="pendingOrders.length===0" :image-style="{height:'60px'}" description="暂无待处理工单" />
        </div>
      </div>
    </div>

    <div class="dashboard-row">
      <div class="chart-panel">
        <div class="panel-header"><h3>设备状态</h3></div>
        <div class="panel-body" style="padding:0">
          <table class="mini-table">
            <thead><tr><th>设备</th><th>类型</th><th>车间</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="eq in equipData" :key="eq.code">
                <td>{{ eq.name }}</td><td>{{ eq.type }}</td><td>{{ eq.workshop }}</td>
                <td><a-tag :color="eq.status==='运行中'?'success':eq.status==='维修中'?'error':'default'">{{ eq.status }}</a-tag></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="chart-panel">
        <div class="panel-header"><h3>待处理预警</h3></div>
        <div class="panel-body" style="padding:0">
          <table class="mini-table">
            <thead><tr><th>类型</th><th>级别</th><th>内容</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="a in alertData" :key="a.id">
                <td><a-tag :color="a.type==='库存'?'orange':a.type==='安灯'?'red':'blue'">{{ a.type }}</a-tag></td>
                <td><a-tag :color="a.level==='紧急'?'red':'orange'">{{ a.level }}</a-tag></td>
                <td>{{ a.title }}</td>
                <td><a-tag :color="a.status==='已处理'?'success':'default'">{{ a.status }}</a-tag></td>
              </tr>
            </tbody>
          </table>
          <a-empty v-if="alertData.length===0" :image-style="{height:'60px'}" description="暂无预警" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  AppstoreOutlined, ThunderboltOutlined, CheckCircleOutlined, AlertOutlined,
  ScanOutlined, FormOutlined, ToolOutlined, SearchOutlined,
  RightOutlined,
} from '@ant-design/icons-vue'
import StatusTag from '@/components/StatusTag.vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getEquipmentList } from '@/api/modules/equipment'
import { getAlertList } from '@/api/modules/basic-data'
import { getIncomingInspectionList, getProcessInspectionList, getOqcInspectionList } from '@/api/modules/quality'

const router = useRouter()

function openMobile(path) {
  const baseUrl = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/')
  window.open(baseUrl + '#/mobile', '_blank')
}

const ppOrders = ref([])
const asmOrders = ref([])
const equipList = ref([])
const alertList = ref([])

const stats = computed(() => {
  const pp = ppOrders.value, asm = asmOrders.value
  const totalOrders = pp.length + asm.length
  const runningOrders = pp.filter(r => r.status === '生产中').length + asm.filter(r => r.status === '生产中').length
  const eq = equipList.value
  const totalEquip = eq.length
  const runningEquip = eq.filter(e => e.status === '运行中').length
  const equipRate = totalEquip ? Math.round(runningEquip / totalEquip * 1000) / 10 : 0
  // 色率从检验数据聚合
  const allInspect = [...(window.__iqc || []), ...(window.__pqc || []), ...(window.__oqc || [])]
  const totalInspect = allInspect.length || 1
  const passCount = allInspect.filter(i => i.checkResult === '合格' || i.result === '合格').length
  const qualityRate = Math.round(passCount / totalInspect * 1000) / 10
  const alertCount = alertList.value.filter(a => a.status === '未处理').length
  return { totalOrders, runningOrders, equipRate, totalEquip, runningEquip, qualityRate, passCount, totalInspect, alertCount }
})

const lineData = computed(() => {
  const lines = {}
  ppOrders.value.forEach(r => {
    if (!lines[r.section]) lines[r.section] = { name: r.section, product: r.materialName, planQty: 0, doneQty: 0, status: '待机' }
    lines[r.section].planQty += r.qty; lines[r.section].doneQty += r.completedQty
    if (r.status === '生产中') lines[r.section].status = '运行中'
    else if (r.status === '已完工' && lines[r.section].status !== '运行中') lines[r.section].status = '已完工'
  })
  asmOrders.value.forEach(r => {
    if (!lines[r.line]) lines[r.line] = { name: r.line, product: r.materialName, planQty: 0, doneQty: 0, status: '待机' }
    lines[r.line].planQty += r.qty; lines[r.line].doneQty += r.completedQty
    if (r.status === '生产中') lines[r.line].status = '运行中'
    else if (r.status === '已完工' && lines[r.line].status !== '运行中') lines[r.line].status = '已完工'
  })
  return Object.values(lines).map(l => ({ ...l, rate: l.planQty ? Math.round(l.doneQty / l.planQty * 100) : 0 }))
})

const pendingOrders = computed(() => {
  return [...ppOrders.value, ...asmOrders.value].filter(r => r.status === '待派工' || r.status === '已发布' || r.status === '生产中').slice(0, 6)
})

const equipData = computed(() => equipList.value.slice(0, 8))
const alertData = computed(() => alertList.value.slice(0, 6))

onMounted(async () => {
  const [ppRes, asmRes, eqRes, alertRes, iqcRes, pqcRes, oqcRes] = await Promise.all([
    getPreProcessWorkOrderList(), getAssemblyWorkOrderList(), getEquipmentList(),
    getAlertList(), getIncomingInspectionList(), getProcessInspectionList(), getOqcInspectionList(),
  ])
  ppOrders.value = ppRes.records || []
  asmOrders.value = asmRes.records || []
  equipList.value = eqRes.records || []
  alertList.value = alertRes.records || []
  // 存到 window 供 stats 计算用
  window.__iqc = iqcRes.records || []
  window.__pqc = pqcRes.records || []
  window.__oqc = oqcRes.records || []
})
</script>

<style scoped lang="less">
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 16px; }
.stat-card {
  background: #fff; border-radius: 8px; padding: 20px; display: flex; align-items: center; gap: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; color: #fff; }
.stat-value { font-size: 28px; font-weight: 700; color: #1a1a1a; }
.stat-label { font-size: 13px; color: #8c8c8c; }
.stat-trend { font-size: 12px; margin-top: 2px; &.up { color: #52c41a; } &.down { color: #ff4d4f; } &.neutral { color: #8c8c8c; } }
.dashboard-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
.chart-panel {
  background: #fff; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); overflow: hidden;
}
.panel-header { padding: 16px 20px 0; display: flex; justify-content: space-between; align-items: center;
  h3 { margin: 0; font-size: 15px; font-weight: 600; }
}
.panel-body { padding: 12px 20px 16px; }
.mini-table { width: 100%; border-collapse: collapse; font-size: 13px;
  th { background: #fafafa; padding: 8px 12px; text-align: left; font-weight: 500; color: #666; border-bottom: 1px solid #f0f0f0; }
  td { padding: 8px 12px; border-bottom: 1px solid #f0f0f0; color: #333; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: #fafafa; }
}
/* 移动端快捷入口卡片 */
.mobile-entry-section {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  margin-bottom: 16px;
  padding: 16px 20px;
}
.mobile-entry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}
.mobile-entry-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #1890ff;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  padding: 4px 12px;
  border: 1px solid #1890ff;
  border-radius: 4px;
  transition: all 0.3s;
  &:hover { background: #1890ff; color: #fff; }
}
.mobile-entry-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.mobile-entry-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    background: #f0f5ff;
    transform: translateY(-1px);
  }
  &:active { transform: scale(0.98); }
}
.me-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #fff;
  flex-shrink: 0;
}
.me-info { min-width: 0; }
.me-name { font-size: 13px; font-weight: 600; color: #333; }
.me-desc { font-size: 11px; color: #999; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
