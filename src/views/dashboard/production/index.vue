<template>
  <div class="page-container">
    <!-- 顶部概览卡片 -->
    <a-row :gutter="16" style="margin-bottom:16px">
      <a-col :span="6"><a-card><a-statistic title="今日计划产量" :value="stats.planQty" /><template #extra><a-tag color="blue">前工序:{{ stats.ppPlan }} / 总装:{{ stats.asmPlan }}</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="今日实际产量" :value="stats.actualQty" :value-style="{color:'#3f8600'}"/><template #extra><a-tag color="green">完成率 {{ stats.rate }}%</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="在制工单" :value="stats.running" /><template #extra><a-tag color="orange">前工序{{ stats.ppRun }} / 总装{{ stats.asmRun }}</a-tag></template></a-card></a-col>
      <a-col :span="6"><a-card><a-statistic title="设备运行率" :value="stats.equipRate + '%'" :value-style="{color:stats.equipRate>80?'#3f8600':'#cf1322'}"/><template #extra><a-tag :color="stats.equipRate>80?'green':'red'">运行{{ stats.runningEquip }}/{{ stats.totalEquip }}台</a-tag></template></a-card></a-col>
    </a-row>

    <!-- 标签切换 -->
    <a-card :bordered="false">
      <a-tabs v-model:activeKey="activeTab">
        <!-- ====== 工单进度看板 ====== -->
        <a-tab-pane key="orders" tab="📋 工单进度">
          <div class="toolbar" style="margin-bottom:12px;display:flex;gap:8px">
            <a-select v-model:value="orderFilter.type" placeholder="全部类型" style="width:130px" allow-clear @change="onFilter">
              <a-select-option value="">全部类型</a-select-option>
              <a-select-option value="前工序">前工序</a-select-option>
              <a-select-option value="总装">总装</a-select-option>
            </a-select>
            <a-select v-model:value="orderFilter.status" placeholder="全部状态" style="width:130px" allow-clear @change="onFilter">
              <a-select-option value="">全部状态</a-select-option>
              <a-select-option value="生产中">生产中</a-select-option>
              <a-select-option value="已完工">已完工</a-select-option>
              <a-select-option value="待派工">待派工</a-select-option>
            </a-select>
          </div>
          <a-table :data-source="filteredOrders" :columns="orderColumns" :pagination="{pageSize:8}" size="small" row-key="orderNo">
            <template #bodyCell="{ column, record }">
              <template v-if="column.dataIndex === 'status'">
                <a-tag :color="record.status === '生产中' ? 'processing' : record.status === '已完工' ? 'success' : 'default'">{{ record.status }}</a-tag>
              </template>
              <template v-if="column.dataIndex === 'progress'">
                <a-progress :percent="record.rate" size="small" :stroke-color="record.rate >= 100 ? '#52c41a' : record.rate > 50 ? '#1890ff' : '#faad14'" style="width:120px" />
              </template>
            </template>
          </a-table>
        </a-tab-pane>

        <!-- ====== 设备状态看板 ====== -->
        <a-tab-pane key="equipment" tab="⚙️ 设备状态">
          <div class="equip-grid">
            <div v-for="eq in equipList" :key="eq.code" class="equip-card" :class="'equip-' + getEquipStatus(eq)">
              <div class="equip-card-header">
                <span class="equip-name">{{ eq.name }}</span>
                <a-tag :color="getEquipStatus(eq) === 'running' ? 'success' : getEquipStatus(eq) === 'warn' ? 'warning' : 'default'">
                  {{ getEquipStatus(eq) === 'running' ? '运行中' : getEquipStatus(eq) === 'warn' ? '待保养' : '离线' }}
                </a-tag>
              </div>
              <div class="equip-card-body">
                <div class="equip-meta"><span>编码</span><span>{{ eq.code }}</span></div>
                <div class="equip-meta"><span>车间</span><span>{{ eq.workshop || '-' }}</span></div>
                <div class="equip-meta"><span>分类</span><span>{{ eq.type || '-' }}</span></div>
              </div>
            </div>
          </div>
        </a-tab-pane>

        <!-- ====== 员工产出看板 ====== -->
        <a-tab-pane key="performance" tab="👷 员工产出">
          <a-table :data-source="perfData" :columns="perfColumns" :pagination="{pageSize:10}" size="small" row-key="worker">
            <template #bodyCell="{ column, record, index }">
              <template v-if="column.dataIndex === 'rank'">
                <span :style="{fontWeight:600,color: index < 3 ? ['#ff4d4f','#faad14','#1890ff'][index] : '#333'}">{{ index + 1 }}</span>
              </template>
              <template v-if="column.dataIndex === 'output'">
                <div class="output-cell">
                  <a-progress :percent="Math.min(record.output / maxOutput * 100, 100)" size="small" :show-info="false" :stroke-color="index < 3 ? ['#ff4d4f','#faad14','#1890ff'][index] : '#52c41a'" />
                  <span class="output-num">{{ record.output }}</span>
                </div>
              </template>
              <template v-if="column.dataIndex === 'qualityRate'">
                <a-tag :color="record.qualityRate >= 98 ? 'success' : record.qualityRate >= 90 ? 'warning' : 'error'">{{ record.qualityRate }}%</a-tag>
              </template>
            </template>
          </a-table>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getEquipmentList } from '@/api/modules/equipment'

const activeTab = ref('orders')
const ppOrders = ref([])
const asmOrders = ref([])
const equipList = ref([])
const orderFilter = reactive({ type: '', status: '' })

// ====== 顶部统计数据 ======
const stats = computed(() => {
  const pp = ppOrders.value; const asm = asmOrders.value
  const ppPlan = pp.reduce((s, r) => s + (r.qty || 0), 0)
  const asmPlan = asm.reduce((s, r) => s + (r.qty || 0), 0)
  const ppActual = pp.reduce((s, r) => s + (r.completedQty || 0), 0)
  const asmActual = asm.reduce((s, r) => s + (r.completedQty || 0), 0)
  const ppRun = pp.filter(r => r.status === '生产中').length
  const asmRun = asm.filter(r => r.status === '生产中').length
  const totalPlan = ppPlan + asmPlan; const totalActual = ppActual + asmActual
  const eq = equipList.value
  const totalEquip = eq.length; const runningEquip = eq.filter(e => e.status === '运行中').length
  return {
    planQty: totalPlan, actualQty: totalActual,
    rate: totalPlan ? +((totalActual / totalPlan * 100).toFixed(1)) : 0,
    running: ppRun + asmRun, ppPlan, asmPlan, ppRun, asmRun,
    totalEquip, runningEquip, equipRate: totalEquip ? +((runningEquip / totalEquip * 100).toFixed(1)) : 0,
  }
})

// ====== 工单进度看板 ======
const allOrders = computed(() => {
  const pp = (ppOrders.value || []).map(r => ({ ...r, _type: '前工序' }))
  const asm = (asmOrders.value || []).map(r => ({ ...r, _type: '总装' }))
  return [...pp, ...asm].map(r => ({
    ...r,
    rate: r.qty ? Math.min(Math.round(r.completedQty / r.qty * 100), 100) : 0,
  }))
})
const filteredOrders = computed(() => {
  let list = allOrders.value
  if (orderFilter.type) list = list.filter(r => r._type === orderFilter.type)
  if (orderFilter.status) list = list.filter(r => r.status === orderFilter.status)
  return list
})
function onFilter() {}
const orderColumns = [
  { title: '工单号', dataIndex: 'orderNo', width: 150 },
  { title: '类型', dataIndex: '_type', width: 70 },
  { title: '物料名称', dataIndex: 'materialName', width: 180 },
  { title: '计划', dataIndex: 'qty', width: 60 },
  { title: '完成', dataIndex: 'completedQty', width: 60 },
  { title: '进度', dataIndex: 'progress', width: 140 },
  { title: '状态', dataIndex: 'status', width: 80 },
]

// ====== 设备状态看板 ======
function getEquipStatus(eq) {
  if (eq.status === '运行中') return 'running'
  const today = new Date().toISOString().substring(0, 10)
  return 'offline'
}

// ====== 员工产出看板 ======
const perfData = computed(() => {
  const workerMap = {}
  allOrders.value.forEach(r => {
    // 从报工数据模拟员工产出（mock中无报工人字段，模拟生成）
    const key = r.status === '生产中' ? '张三' : ['李四','王五','赵六','钱七','孙八'][r.id % 5]
    if (!workerMap[key]) workerMap[key] = { worker: key, output: 0, orders: 0, passQty: 0 }
    workerMap[key].output += (r.completedQty || 0)
    workerMap[key].orders += 1
    workerMap[key].passQty += Math.round((r.completedQty || 0) * (0.92 + Math.random() * 0.07))
  })
  return Object.values(workerMap).sort((a, b) => b.output - a.output).map(w => ({
    ...w, qualityRate: w.output ? +((w.passQty / w.output * 100).toFixed(1)) : 100,
  }))
})
const maxOutput = computed(() => Math.max(...perfData.value.map(w => w.output), 1))
const perfColumns = [
  { title: '排名', dataIndex: 'rank', width: 50 },
  { title: '操作人', dataIndex: 'worker', width: 80 },
  { title: '产出数量', dataIndex: 'output', width: 170 },
  { title: '完成工单', dataIndex: 'orders', width: 80 },
  { title: '良率', dataIndex: 'qualityRate', width: 80 },
]

onMounted(async () => {
  const [ppRes, asmRes, eqRes] = await Promise.all([
    getPreProcessWorkOrderList(), getAssemblyWorkOrderList(), getEquipmentList(),
  ])
  ppOrders.value = ppRes.records || []
  asmOrders.value = asmRes.records || []
  equipList.value = eqRes.records || []
})
</script>

<style scoped>
.equip-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.equip-card {
  background: #fff; border: 1px solid #f0f0f0; border-radius: 8px; padding: 14px;
  transition: all 0.2s; border-left: 4px solid #d9d9d9;
}
.equip-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.equip-running { border-left-color: #52c41a; }
.equip-warn { border-left-color: #faad14; }
.equip-offline { border-left-color: #d9d9d9; }
.equip-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.equip-name { font-weight: 600; font-size: 13px; color: #333; }
.equip-card-body { }
.equip-meta { display: flex; justify-content: space-between; font-size: 12px; line-height: 22px; color: #999; }
.equip-meta span:last-child { color: #333; }

.output-cell { display: flex; align-items: center; gap: 8px; }
.output-cell :deep(.ant-progress) { flex: 1; min-width: 0; margin: 0; }
.output-num { flex: 0 0 auto; min-width: 40px; text-align: right; font-variant-numeric: tabular-nums; font-weight: 500; color: #1f2937; }
</style>
