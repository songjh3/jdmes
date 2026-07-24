<template>
  <a-layout-sider
    v-model:collapsed="collapsed"
    :width="240"
    :collapsed-width="64"
    :trigger="null"
    class="sidebar"
  >
    <div class="logo">
      <img src="/vite.svg" alt="logo" />
      <h1 v-show="!collapsed">MES 管理系统</h1>
    </div>
    <a-menu
      v-model:open-keys="openKeys"
      v-model:selected-keys="selectedKeys"
      mode="inline"
      theme="dark"
      :inline-collapsed="collapsed"
      @click="onMenuClick"
    >
      <a-menu-item key="/dashboard">
        <pie-chart-outlined />
        <span>首页</span>
      </a-menu-item>

      <!-- 基础数据 -->
      <a-sub-menu key="basic-data">
        <template #title><span><appstore-outlined /><span>基础数据</span></span></template>
        <a-menu-item key="/basic-data/material">物料管理</a-menu-item>
        <a-menu-item key="/basic-data/material-category">物料分类</a-menu-item>
        <a-menu-item key="/basic-data/bom">BOM管理</a-menu-item>
        <a-menu-item key="/basic-data/print-template">打印模板</a-menu-item>
        <a-menu-item key="/basic-data/inspection-standard">检验标准</a-menu-item>
        <a-menu-item key="/basic-data/sampling-rule">抽样规则</a-menu-item>
        <a-menu-item key="/basic-data/transport-box">周转箱定义</a-menu-item>
        <a-sub-menu key="equip-config">
          <template #title><span>设备配置</span></template>
          <a-menu-item key="/basic-data/equipment-category">设备分类</a-menu-item>
          <a-menu-item key="/basic-data/equipment-check-config">设备点检配置</a-menu-item>
          <a-menu-item key="/basic-data/equipment-patrol-config">设备巡检配置</a-menu-item>
          <a-menu-item key="/basic-data/equipment-maintenance-def">设备维保定义</a-menu-item>
        </a-sub-menu>
        <a-sub-menu key="mold-config">
          <template #title><span>模具配置</span></template>
          <a-menu-item key="/basic-data/mold-category">模具分类</a-menu-item>
          <a-menu-item key="/basic-data/mold-location">模具库位</a-menu-item>
          <a-menu-item key="/basic-data/mold-check-maint-item">上下模点检保养项</a-menu-item>
          <a-menu-item key="/basic-data/mold-cycle-maint-def">模具周期保养定义</a-menu-item>
        </a-sub-menu>
      </a-sub-menu>

      <!-- 前工序管理 -->
      <a-sub-menu key="pre-process">
        <template #title><span><tool-outlined /><span>前工序管理</span></span></template>
        <a-menu-item key="/production/pre-process/plan">前工序计划</a-menu-item>
        <a-menu-item key="/production/pre-process/work-order">前工序工单</a-menu-item>
        <a-menu-item key="/production/pre-process/workshop">车间维护</a-menu-item>
        <a-menu-item key="/production/pre-process/section">工段维护</a-menu-item>
        <a-menu-item key="/production/pre-process/team">班组维护</a-menu-item>
      </a-sub-menu>

      <!-- 总装管理 -->
      <a-sub-menu key="assembly">
        <template #title><span><container-outlined /><span>总装管理</span></span></template>
        <a-menu-item key="/production/assembly/plan">总装计划</a-menu-item>
        <a-menu-item key="/production/assembly/work-order">总装工单</a-menu-item>
        <a-menu-item key="/production/assembly/record">过站记录</a-menu-item>
        <a-menu-item key="/production/assembly/workshop">总装车间</a-menu-item>
        <a-menu-item key="/production/assembly/line">总装产线</a-menu-item>
        <a-menu-item key="/production/assembly/workstation">产线工位</a-menu-item>
        <a-menu-item key="/production/assembly/team">班组维护</a-menu-item>
        <a-menu-item key="/production/assembly/key-part">关键件记录</a-menu-item>
        <a-menu-item key="/production/assembly/key-part-replace">关键件替换</a-menu-item>
        <a-menu-item key="/production/assembly/key-part-def">关键件定义</a-menu-item>
      </a-sub-menu>

      <!-- 质量管理 -->
      <a-sub-menu key="quality">
        <template #title><span><safety-certificate-outlined /><span>质量管理</span></span></template>
        <a-menu-item key="/quality/incoming">IQC来料检</a-menu-item>
        <a-menu-item key="/quality/process">IPQC过程检</a-menu-item>
        <a-menu-item key="/quality/oqc">OQC检验</a-menu-item>
        <a-menu-item key="/quality/ncr">不合格品处理</a-menu-item>
        <a-menu-item key="/quality/rework-order">返工工单</a-menu-item>
      </a-sub-menu>

      <!-- 设备管理 -->
      <a-sub-menu key="equipment">
        <template #title><span><setting-outlined /><span>设备管理</span></span></template>
        <a-menu-item key="/equipment/list">设备台账</a-menu-item>
        <a-menu-item key="/equipment/check">设备点检</a-menu-item>
        <a-menu-item key="/equipment/patrol">设备巡检</a-menu-item>
        <a-menu-item key="/equipment/maintenance">设备保养</a-menu-item>
        <a-menu-item key="/equipment/spare-parts">备件管理</a-menu-item>
      </a-sub-menu>

      <!-- 模具管理 -->
      <a-sub-menu key="tooling">
        <template #title><span><skin-outlined /><span>模具管理</span></span></template>
        <a-menu-item key="/tooling">模具台账</a-menu-item>
        <a-menu-item key="/tooling/record">上/下机点检</a-menu-item>
        <a-menu-item key="/tooling/maintenance">模具保养</a-menu-item>
      </a-sub-menu>

      <!-- 库存管理 -->
      <a-sub-menu key="inventory">
        <template #title><span><database-outlined /><span>库存管理</span></span></template>
        <a-menu-item key="/inventory/list">库存列表</a-menu-item>
        <a-menu-item key="/inventory/log">库存日志</a-menu-item>
        <a-menu-item key="/inventory/location">库位管理</a-menu-item>
        <a-menu-item key="/inventory/purchase">采购入库单</a-menu-item>
        <a-menu-item key="/inventory/issue">生产领料</a-menu-item>
        <a-menu-item key="/inventory/receipt">完工入库</a-menu-item>
        <a-menu-item key="/inventory/check">库存盘点</a-menu-item>
        <a-menu-item key="/inventory/transfer">库存调拨</a-menu-item>
      </a-sub-menu>

      <!-- 安灯管理 -->
      <a-sub-menu key="andon">
        <template #title><span><alert-outlined /><span>安灯管理</span></span></template>
        <a-menu-item key="/andon">安灯管理</a-menu-item>
      </a-sub-menu>

      <!-- ESOP管理 -->
      <a-sub-menu key="esop">
        <template #title><span><file-text-outlined /><span>ESOP管理</span></span></template>
        <a-menu-item key="/esop">SOP管理</a-menu-item>
        <a-menu-item key="/esop/line-board">产线ESOP看板</a-menu-item>
      </a-sub-menu>

      <!-- 生产追溯 -->
      <a-menu-item key="/traceability">
        <search-outlined />
        <span>生产追溯</span>
      </a-menu-item>

      <!-- 预警通知 -->
      <a-menu-item key="/alert">
        <bell-outlined />
        <span>预警通知</span>
      </a-menu-item>

      <!-- 业务报表 -->
      <a-sub-menu key="reports">
        <template #title><span><bar-chart-outlined /><span>业务报表</span></span></template>
        <a-menu-item key="/production/daily-report">生产日报</a-menu-item>
        <a-menu-item key="/dashboard/production">生产看板</a-menu-item>
        <a-menu-item key="/dashboard/performance">员工绩效</a-menu-item>
        <a-menu-item key="/reports/completion">工单完工统计</a-menu-item>
        <a-menu-item key="/reports/quality">质量统计报表</a-menu-item>
        <a-menu-item key="/reports/stock">库存周转报表</a-menu-item>
      </a-sub-menu>

      <!-- 系统管理 -->
      <a-sub-menu key="system">
        <template #title><span><user-outlined /><span>系统管理</span></span></template>
        <a-menu-item key="/system/user">用户管理</a-menu-item>
        <a-menu-item key="/system/role">角色权限</a-menu-item>
        <a-menu-item key="/system/department">部门管理</a-menu-item>
        <a-menu-item key="/system/params">控制参数</a-menu-item>
        <a-menu-item key="/system/log">操作日志</a-menu-item>
      </a-sub-menu>
    </a-menu>
  </a-layout-sider>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import {
  PieChartOutlined, ToolOutlined, SettingOutlined,
  DatabaseOutlined, UserOutlined, AppstoreOutlined,
  BarChartOutlined, FileTextOutlined, SafetyCertificateOutlined,
  ContainerOutlined, AlertOutlined, SkinOutlined,
  SearchOutlined, BellOutlined,
} from '@ant-design/icons-vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const collapsed = computed({
  get: () => appStore.collapsed,
  set: (val) => { appStore.collapsed = val }
})
const selectedKeys = ref([route.path])
const openKeys = ref([])

watch(
  () => route.path,
  (path) => {
    selectedKeys.value = [path]
    // 自动展开父级菜单
    const map = {
      '/production/pre-process': 'pre-process',
      '/production/assembly': 'assembly',
      '/production/daily-report': 'reports',
      '/inventory': 'inventory',
      '/reports': 'reports',
      '/quality': 'quality',
      '/quality/rework-order': 'quality',
      '/equipment': 'equipment',
      '/basic-data': 'basic-data',
      '/esop': 'esop',
      '/esop/line-board': 'esop',
      '/andon': 'andon',
      '/alert': 'alert',
      '/traceability': 'traceability',
      '/tooling': 'tooling',
      '/system': 'system',
      '/dashboard/production': 'reports',
      '/dashboard/performance': 'reports',
    }
    for (const [prefix, key] of Object.entries(map)) {
      if (path.startsWith(prefix)) {
        if (!openKeys.value.includes(key)) {
          openKeys.value = [key]
        }
        break
      }
    }
  },
  { immediate: true },
)

function onMenuClick({ key }) {
  router.push(key)
}
</script>

<style scoped lang="less">
.sidebar {
  height: 100vh;
  position: sticky;
  top: 0;
  left: 0;
  overflow-y: auto;
  background: #001529;
}
.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  img { width: 28px; }
  h1 { color: #fff; font-size: 16px; margin: 0; white-space: nowrap; }
}
</style>
