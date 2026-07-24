<template>
  <a-layout-header class="header">
    <div class="header-left">
      <MenuFoldOutlined v-if="!collapsed" class="trigger" @click="toggle" />
      <MenuUnfoldOutlined v-else class="trigger" @click="toggle" />
      <a-breadcrumb>
        <a-breadcrumb-item>MES制造执行系统</a-breadcrumb-item>
        <a-breadcrumb-item>{{ pageTitle }}</a-breadcrumb-item>
      </a-breadcrumb>
    </div>
    <div class="header-right">
      <span class="current-time">{{ currentTime }}</span>
      <a-tooltip placement="bottom" title="在前工序报工、总装过站、质检报检、安灯呼叫等10项移动功能">
        <a href="#/mobile" target="_blank" class="mobile-link">
          <mobile-outlined />
          <span class="mobile-link-text">移动端</span>
        </a>
      </a-tooltip>
      <a-dropdown>
        <a class="user-info" @click.prevent>
          <user-outlined />
          <span>管理员</span>
          <down-outlined />
        </a>
        <template #overlay>
          <a-menu>
            <a-menu-item><user-outlined />个人中心</a-menu-item>
            <a-menu-item><setting-outlined />系统设置</a-menu-item>
            <a-menu-divider />
            <a-menu-item @click="onLogout"><logout-outlined />退出登录</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </a-layout-header>
</template>

<script setup >
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DownOutlined,
  MobileOutlined,
} from '@ant-design/icons-vue'
import dayjs from 'dayjs'

const route = useRoute()
const appStore = useAppStore()
const collapsed = computed(() => appStore.collapsed)
const currentTime = ref('')
let timer = null

const pageTitle = computed(() => {
  const map = {
    '/dashboard': '首页',
    '/production/pre-process/plan': '前工序计划',
    '/production/pre-process/work-order': '前工序工单',
    '/production/pre-process/workshop': '前工序车间',
    '/production/pre-process/section': '前工序工段',
    '/production/pre-process/team': '前工序班组',
    '/production/assembly/plan': '总装计划',
    '/production/assembly/work-order': '总装工单',
    '/production/assembly/record': '过站记录',
    '/production/assembly/workshop': '总装车间',
    '/production/assembly/line': '总装产线',
    '/production/assembly/workstation': '产线工位',
    '/production/assembly/team': '总装班组',
    '/production/assembly/key-part': '关键件记录',
    '/production/assembly/key-part-replace': '关键件替换',
    '/production/assembly/key-part-def': '关键件定义',
    '/production/daily-report': '生产日报',
    '/dashboard/production': '生产看板',
    '/inventory/list': '库存列表',
    '/inventory/log': '库存日志',
    '/inventory/location': '库位管理',
    '/inventory/purchase': '采购入库单',
    '/quality/incoming': 'IQC来料检',
    '/quality/process': 'IPQC过程检',
    '/quality/oqc': 'OQC检验',
    '/quality/ncr': '不合格品处理',
    '/quality/rework-order': '返工工单',
    '/equipment/list': '设备台账',
    '/equipment/check': '设备点检',
    '/equipment/patrol': '设备巡检',
    '/equipment/maintenance': '设备保养',
    '/equipment/spare-parts': '备件管理',
    '/basic-data/material': '物料管理',
    '/basic-data/material-category': '物料分类',
    '/basic-data/equipment': '设备管理',
    '/basic-data/equipment-category': '设备分类',
    '/basic-data/bom': 'BOM管理',
    '/basic-data/inspection-standard': '检验标准',
    '/basic-data/sampling-rule': '抽样规则',
    '/basic-data/equipment-check-config': '设备点检配置',
    '/basic-data/equipment-patrol-config': '设备巡检配置',
    '/basic-data/equipment-maintenance-def': '设备维保定义',
    '/basic-data/transport-box': '周转箱定义',
    '/basic-data/mold-category': '模具分类',
    '/basic-data/mold-check-maint-item': '上下模点检保养项',
    '/basic-data/mold-location': '模具库位',
    '/basic-data/mold-cycle-maint-def': '模具周期保养定义',
    '/esop': 'SOP管理',
    '/esop/line-board': '产线ESOP看板',
    '/andon': '安灯管理',
    '/alert': '预警通知',
    '/tooling': '模具台账',
    '/tooling/record': '上机/下机记录',
    '/tooling/check': '模具点检',
    '/tooling/maintenance': '维保计划',
    '/traceability': '生产追溯',
    '/reports/completion': '工单完工统计',
    '/reports/quality': '质量统计报表',
    '/reports/stock': '库存周转报表',
    '/system/user': '用户管理',
    '/system/role': '角色权限',
    '/system/log': '操作日志',
    '/system/department': '部门管理',
    '/system/params': '控制参数',
  }
  return map[route.path] || 'MES生产管理系统'
})

function toggle() {
  appStore.toggleCollapsed()
}

function onLogout() {
  localStorage.removeItem('token')
  window.location.hash = '#/login'
}

onMounted(() => {
  currentTime.value = dayjs().format('YYYY年MM月DD日 HH:mm:ss')
  timer = setInterval(() => {
    currentTime.value = dayjs().format('YYYY年MM月DD日 HH:mm:ss')
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="less">
.header {
  background: #fff !important;
  padding: 0 24px;
  height: 64px;
  line-height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .trigger {
    font-size: 18px;
    cursor: pointer;
    transition: color 0.3s;
    &:hover {
      color: #1890ff;
    }
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .current-time {
    font-size: 14px;
    color: #8c8c8c;
  }
  .user-info {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #333;
    cursor: pointer;
  }
  .mobile-link {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #595959;
    font-size: 13px;
    padding: 4px 8px;
    border: none;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.3s;
    &:hover { background: #f0f0f0; color: #1890ff; }
    .mobile-link-text { font-weight: 500; }
  }
}
</style>