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

    <!-- 菜单搜索 -->
    <div v-if="!collapsed" class="menu-search">
      <a-input v-model:value="keyword" placeholder="搜索菜单" allow-clear>
        <template #prefix><search-outlined /></template>
      </a-input>
    </div>

    <a-menu
      v-if="filteredMenu.length"
      v-model:open-keys="openKeys"
      v-model:selected-keys="selectedKeys"
      mode="inline"
      theme="dark"
      :inline-collapsed="collapsed"
      @click="onMenuClick"
    >
      <template v-for="item in filteredMenu" :key="item.key">
        <MenuNode :item="item" :keyword="keyword" />
      </template>
    </a-menu>
    <div v-else class="no-match">未找到匹配的菜单</div>
  </a-layout-sider>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import MenuNode from './MenuNode.vue'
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
const keyword = ref('')

/* ===== 菜单数据 ===== */
const menuTree = [
  { key: '/dashboard', label: '首页', icon: PieChartOutlined },

  {
    key: 'basic-data', label: '基础数据', icon: AppstoreOutlined,
    children: [
      { key: '/basic-data/material', label: '物料管理' },
      { key: '/basic-data/material-category', label: '物料分类' },
      { key: '/basic-data/bom', label: 'BOM管理' },
      { key: '/basic-data/print-template', label: '打印模板' },
      { key: '/basic-data/inspection-standard', label: '检验标准' },
      { key: '/basic-data/sampling-rule', label: '抽样规则' },
      { key: '/basic-data/transport-box', label: '周转箱定义' },
      { key: '/basic-data/employee', label: '员工档案' },
      { key: '/basic-data/equipment', label: '设备管理' },
      {
        key: 'equip-config', label: '设备配置',
        children: [
          { key: '/basic-data/equipment-category', label: '设备分类' },
          { key: '/basic-data/equipment-check-config', label: '设备点检配置' },
          { key: '/basic-data/equipment-patrol-config', label: '设备巡检配置' },
          { key: '/basic-data/equipment-maintenance-def', label: '设备维保定义' },
        ],
      },
      {
        key: 'mold-config', label: '模具配置',
        children: [
          { key: '/basic-data/mold-category', label: '模具分类' },
          { key: '/basic-data/mold-location', label: '模具库位' },
          { key: '/basic-data/mold-check-maint-item', label: '上下模点检保养项' },
          { key: '/basic-data/mold-cycle-maint-def', label: '模具周期保养定义' },
        ],
      },
    ],
  },

  {
    key: 'pre-process', label: '前工序管理', icon: ToolOutlined,
    children: [
      { key: '/production/pre-process/plan', label: '前工序计划' },
      { key: '/production/pre-process/work-order', label: '前工序工单' },
      { key: '/production/pre-process/workshop', label: '车间维护' },
      { key: '/production/pre-process/section', label: '工段维护' },
      { key: '/production/pre-process/team', label: '班组维护' },
      { key: '/production/pre-process/line', label: '产线维护' },
      { key: '/production/pre-process/workstation', label: '工位维护' },
      { key: '/production/pre-process/handover', label: '交接班记录' },
    ],
  },

  {
    key: 'assembly', label: '总装管理', icon: ContainerOutlined,
    children: [
      { key: '/production/assembly/plan', label: '总装计划' },
      { key: '/production/assembly/work-order', label: '总装工单' },
      { key: '/production/assembly/record', label: '过站记录' },
      { key: '/production/assembly/workshop', label: '总装车间' },
      { key: '/production/assembly/line', label: '总装产线' },
      { key: '/production/assembly/workstation', label: '产线工位' },
      { key: '/production/assembly/team', label: '班组维护' },
      { key: '/production/assembly/key-part', label: '关键件记录' },
      { key: '/production/assembly/key-part-replace', label: '关键件替换' },
      { key: '/production/assembly/key-part-def', label: '关键件定义' },
    ],
  },

  {
    key: 'quality', label: '质量管理', icon: SafetyCertificateOutlined,
    children: [
      { key: '/quality/incoming', label: 'IQC来料检' },
      { key: '/quality/process', label: 'IPQC过程检' },
      { key: '/quality/oqc', label: 'OQC检验' },
      { key: '/quality/ncr', label: '不合格品处理' },
      { key: '/quality/rework-order', label: '返工工单' },
      { key: '/quality/gauge', label: '量具管理' },
      { key: '/quality/spc', label: 'SPC分析' },
    ],
  },

  {
    key: 'equipment', label: '设备管理', icon: SettingOutlined,
    children: [
      { key: '/equipment/list', label: '设备台账' },
      { key: '/equipment/check', label: '设备点检' },
      { key: '/equipment/patrol', label: '设备巡检' },
      { key: '/equipment/maintenance', label: '设备保养' },
      { key: '/equipment/spare-parts', label: '备件管理' },
      { key: '/equipment/repair', label: '维修工单' },
    ],
  },

  {
    key: 'tooling', label: '模具管理', icon: SkinOutlined,
    children: [
      { key: '/tooling', label: '模具台账' },
      { key: '/tooling/check', label: '模具点检' },
      { key: '/tooling/record', label: '上/下机点检' },
      { key: '/tooling/maintenance', label: '模具保养' },
    ],
  },

  {
    key: 'inventory', label: '库存管理', icon: DatabaseOutlined,
    children: [
      { key: '/inventory/list', label: '库存列表' },
      { key: '/inventory/summary', label: '汇总库存' },
      { key: '/inventory/log', label: '库存日志' },
      { key: '/inventory/location', label: '库位管理' },
      { key: '/inventory/purchase', label: '采购入库单' },
      { key: '/inventory/issue', label: '生产发料' },
      { key: '/inventory/receipt', label: '完工入库' },
      { key: '/inventory/check', label: '库存盘点' },
      { key: '/inventory/transfer', label: '库存调拨' },
      { key: '/inventory/aging', label: '库龄呆滞分析' },
    ],
  },

  {
    key: 'andon', label: '安灯管理', icon: AlertOutlined,
    children: [
      { key: '/andon', label: '安灯管理' },
    ],
  },

  {
    key: 'esop', label: 'ESOP管理', icon: FileTextOutlined,
    children: [
      { key: '/esop', label: 'SOP管理' },
      { key: '/esop/line-board', label: '产线ESOP看板' },
    ],
  },

  { key: '/traceability', label: '生产追溯', icon: SearchOutlined },

  { key: '/alert', label: '预警通知', icon: BellOutlined },

  {
    key: 'reports', label: '业务报表', icon: BarChartOutlined,
    children: [
      { key: '/production/daily-report', label: '生产日报' },
      { key: '/dashboard/production', label: '生产看板' },
      { key: '/dashboard/performance', label: '员工绩效' },
      { key: '/reports/completion', label: '工单完工统计' },
      { key: '/reports/quality', label: '质量统计报表' },
      { key: '/reports/stock', label: '库存周转报表' },
    ],
  },

  {
    key: 'system', label: '系统管理', icon: UserOutlined,
    children: [
      { key: '/system/user', label: '用户管理' },
      { key: '/system/role', label: '角色权限' },
      { key: '/system/department', label: '部门管理' },
      { key: '/system/params', label: '控制参数' },
      { key: '/system/log', label: '操作日志' },
    ],
  },
]

/* ===== 菜单搜索 ===== */
function matchLabel(label, kw) {
  return String(label).toLowerCase().includes(kw.toLowerCase())
}

// 递归过滤，保留命中节点及其父级层级
function filterTree(items, kw) {
  const result = []
  for (const item of items) {
    if (item.children) {
      const children = filterTree(item.children, kw)
      if (children.length) {
        result.push({ ...item, children })
      }
    } else if (matchLabel(item.label, kw)) {
      result.push(item)
    }
  }
  return result
}

const filteredMenu = computed(() => {
  const kw = keyword.value.trim()
  return kw ? filterTree(menuTree, kw) : menuTree
})

// 收集所有子菜单 key，搜索时自动展开
function collectSubKeys(items, acc = []) {
  items.forEach(item => {
    if (item.children) {
      acc.push(item.key)
      collectSubKeys(item.children, acc)
    }
  })
  return acc
}

let prevOpenKeys = []
watch(keyword, (kw) => {
  if (kw.trim()) {
    prevOpenKeys = [...openKeys.value]
    openKeys.value = collectSubKeys(filteredMenu.value)
  } else if (prevOpenKeys.length) {
    openKeys.value = prevOpenKeys
  }
})

// 折叠时清空搜索，避免折叠态下菜单被过滤
watch(collapsed, (val) => {
  if (val) keyword.value = ''
})

watch(
  () => route.path,
  (path) => {
    selectedKeys.value = [path]
    // 搜索状态下保持展开结果，不重置 openKeys
    if (keyword.value.trim()) return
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
.menu-search {
  padding: 10px 12px 4px;
  :deep(.ant-input-affix-wrapper) {
    background: rgba(255, 255, 255, 0.1);
    border-color: transparent;
    &:hover, &:focus-within { border-color: transparent; }
    input {
      background: transparent;
      color: #fff;
    }
    input::placeholder { color: rgba(255, 255, 255, 0.45); }
    .anticon { color: rgba(255, 255, 255, 0.5); }
  }
}
.no-match {
  color: rgba(255, 255, 255, 0.45);
  text-align: center;
  padding: 20px 0;
  font-size: 13px;
}
</style>
