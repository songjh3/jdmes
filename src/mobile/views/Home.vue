<template>
  <div class="mobile-home">
   

    <!-- 今日概览 -->
    <div class="home-stats">
      <div class="stat-item">
        <div class="stat-num">{{ stats.runningOrders }}</div>
        <div class="stat-label">生产中工单</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">{{ stats.todayOutput }}</div>
        <div class="stat-label">今日产量</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">{{ stats.alertCount }}</div>
        <div class="stat-label">待处理异常</div>
      </div>
    </div>

    <!-- 九宫格菜单 -->
    <div class="home-grid">
      <div class="grid-item" @click="$router.push('/mobile/pre-report')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#1890ff,#096dd9)">
          <form-outlined />
        </div>
        <span>前工序报工</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/asm-station')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#52c41a,#389e0d)">
          <scan-outlined />
        </div>
        <span>总装过站</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/asm-keypart')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#faad14,#d48806)">
          <swap-outlined />
        </div>
        <span>关键件换绑</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/quality-check')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#13c2c2,#006d75)">
          <check-circle-outlined />
        </div>
        <span>质检报检</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/andon-call')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#ff4d4f,#cf1322)">
          <alert-outlined />
        </div>
        <span>安灯呼叫</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/traceability')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#eb2f96,#9254de)">
          <search-outlined />
        </div>
        <span>产品追溯</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/equipment-check')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#2f54eb,#1d39c4)">
          <tool-outlined />
        </div>
        <span>设备点检</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/equipment-patrol')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#597ef7,#2f54eb)">
          <eye-outlined />
        </div>
        <span>设备巡检</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/equipment-maintenance')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#73d13d,#389e0d)">
          <tool-outlined />
        </div>
        <span>设备保养</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/mold-maintenance')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#ff85c0,#eb2f96)">
          <skin-outlined />
        </div>
        <span>模具保养</span>
      </div>
      <div class="grid-item" @click="$router.push('/mobile/material-issue')">
        <div class="grid-icon" style="background:linear-gradient(135deg,#722ed1,#531dab)">
          <inbox-outlined />
        </div>
        <span>生产发料</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  FormOutlined, ScanOutlined,
  CheckCircleOutlined, AlertOutlined, SearchOutlined,
  ToolOutlined, EyeOutlined, SkinOutlined, InboxOutlined,
} from '@ant-design/icons-vue'
import SwapOutlined from '@ant-design/icons-vue/es/icons/SwapOutlined'
import { getPreProcessWorkOrderList, getAssemblyWorkOrderList } from '@/api/modules/production'
import { getAlertList } from '@/api/modules/basic-data'

const username = computed(() => localStorage.getItem('mobile_user') || '操作员')
const currentTime = ref('')
const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜深了，注意休息'
  if (h < 12) return '早上好，开始工作吧'
  if (h < 14) return '中午好，记得休息'
  if (h < 18) return '下午好，继续加油'
  return '晚上好，辛苦了'
})

const stats = ref({ runningOrders: 0, todayOutput: 0, alertCount: 0 })

onMounted(async () => {
  currentTime.value = new Date().toLocaleString('zh-CN')
  setInterval(() => { currentTime.value = new Date().toLocaleString('zh-CN') }, 1000)

  const [ppRes, asmRes, alertRes] = await Promise.all([
    getPreProcessWorkOrderList({ status: '生产中' }),
    getAssemblyWorkOrderList({ status: '生产中' }),
    getAlertList({ status: '未处理' }),
  ])
  const pp = ppRes.records || []
  const asm = asmRes.records || []
  stats.value = {
    runningOrders: pp.length + asm.length,
    todayOutput: pp.reduce((s, r) => s + (r.completedQty || 0), 0) + asm.reduce((s, r) => s + (r.completedQty || 0), 0),
    alertCount: (alertRes.records || []).length,
  }
})
</script>

<style scoped>
.mobile-home { padding-bottom: 20px; }
.home-welcome {
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 12px; padding: 20px; color: #fff;
  margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-start;
}
.welcome-text h2 { font-size: 20px; margin: 0; font-weight: 600; }
.welcome-text p { font-size: 13px; opacity: 0.8; margin: 4px 0 0; }
.welcome-time { font-size: 11px; opacity: 0.6; white-space: nowrap; }
.home-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 20px;
}
.stat-item {
  background: #fff; border-radius: 10px; padding: 14px 10px; text-align: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.stat-num { font-size: 24px; font-weight: 700; color: #1890ff; }
.stat-label { font-size: 11px; color: #999; margin-top: 2px; }
.home-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
}
.grid-item {
  background: #fff; border-radius: 12px; padding: 18px 8px 14px;
  text-align: center; box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  cursor: pointer; transition: transform 0.2s;
  &:active { transform: scale(0.95); }
  span { display: block; font-size: 13px; color: #333; margin-top: 8px; font-weight: 500; }
}
.grid-icon {
  width: 48px; height: 48px; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; color: #fff; margin: 0 auto;
}
</style>
