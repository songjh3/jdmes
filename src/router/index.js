import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import mobileRoutes from '@/mobile/router.js'

const routes = [
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      /* ===== 首页 ===== */
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Dashboard.vue'),
        meta: { title: '首页' },
      },

      /* ===== 前工序管理 ===== */
      { path: 'production/pre-process/plan', name: 'PreProcessPlan', component: () => import('@/views/production/pre-process/plan/index.vue'), meta: { title: '前工序计划' } },
      { path: 'production/pre-process/work-order', name: 'PreProcessWorkOrder', component: () => import('@/views/production/pre-process/work-order/index.vue'), meta: { title: '前工序工单' } },
      { path: 'production/pre-process/workshop', name: 'PreProcessWorkshop', component: () => import('@/views/production/pre-process/workshop/index.vue'), meta: { title: '前工序车间' } },
      { path: 'production/pre-process/section', name: 'PreProcessSection', component: () => import('@/views/production/pre-process/section/index.vue'), meta: { title: '前工序工段' } },
      { path: 'production/pre-process/team', name: 'PreProcessTeam', component: () => import('@/views/production/pre-process/team/index.vue'), meta: { title: '前工序班组' } },
      { path: 'production/pre-process/line', name: 'PreProcessLine', component: () => import('@/views/production/pre-process/line/index.vue'), meta: { title: '前工序产线' } },
      { path: 'production/pre-process/workstation', name: 'PreProcessWorkstation', component: () => import('@/views/production/pre-process/workstation/index.vue'), meta: { title: '前工序工位' } },
      { path: 'production/pre-process/handover', name: 'PreProcessHandover', component: () => import('@/views/production/pre-process/handover/index.vue'), meta: { title: '交接班记录' } },

      /* ===== 总装管理 ===== */
      { path: 'production/assembly/plan', name: 'AssemblyPlan', component: () => import('@/views/production/assembly/plan/index.vue'), meta: { title: '总装计划' } },
      { path: 'production/assembly/work-order', name: 'AssemblyWorkOrder', component: () => import('@/views/production/assembly/work-order/index.vue'), meta: { title: '总装工单' } },
      { path: 'production/assembly/record', name: 'AssemblyRecord', component: () => import('@/views/production/assembly/record/index.vue'), meta: { title: '过站记录' } },
      { path: 'production/assembly/workshop', name: 'AssemblyWorkshop', component: () => import('@/views/production/assembly/workshop/index.vue'), meta: { title: '总装车间' } },
      { path: 'production/assembly/line', name: 'AssemblyLine', component: () => import('@/views/production/assembly/line/index.vue'), meta: { title: '总装产线' } },
      { path: 'production/assembly/workstation', name: 'AssemblyWorkstation', component: () => import('@/views/production/assembly/workstation/index.vue'), meta: { title: '产线工位' } },
      { path: 'production/assembly/team', name: 'AssemblyTeam', component: () => import('@/views/production/assembly/team/index.vue'), meta: { title: '总装班组' } },
      { path: 'production/assembly/key-part', name: 'AssemblyKeyPart', component: () => import('@/views/production/assembly/key-part/index.vue'), meta: { title: '关键件记录' } },
      { path: 'production/assembly/key-part-replace', name: 'AssemblyKeyPartReplace', component: () => import('@/views/production/assembly/key-part-replace/index.vue'), meta: { title: '关键件替换记录' } },
      { path: 'production/assembly/key-part-def', name: 'KeyPartDef', component: () => import('@/views/production/assembly/key-part-def/index.vue'), meta: { title: '关键件定义' } },
      { path: 'production/daily-report', name: 'ProductionDailyReport', component: () => import('@/views/production/daily-report/index.vue'), meta: { title: '生产日报' } },

      /* ===== 库存管理 ===== */
      { path: 'inventory/list', name: 'InventoryList', component: () => import('@/views/inventory/list/index.vue'), meta: { title: '库存列表' } },
      { path: 'inventory/summary', name: 'InventorySummary', component: () => import('@/views/inventory/summary/index.vue'), meta: { title: '汇总库存' } },
      { path: 'inventory/log', name: 'InventoryLog', component: () => import('@/views/inventory/log/index.vue'), meta: { title: '库存日志' } },
      { path: 'inventory/location', name: 'InventoryLocation', component: () => import('@/views/inventory/location/index.vue'), meta: { title: '库位管理' } },
      { path: 'inventory/purchase', name: 'InventoryPurchase', component: () => import('@/views/inventory/purchase/index.vue'), meta: { title: '采购入库单' } },
      { path: 'inventory/issue', name: 'InventoryIssue', component: () => import('@/views/inventory/issue/index.vue'), meta: { title: '生产领料' } },
      { path: 'inventory/receipt', name: 'InventoryReceipt', component: () => import('@/views/inventory/receipt/index.vue'), meta: { title: '完工入库' } },
      { path: 'inventory/check', name: 'InventoryCheck', component: () => import('@/views/inventory/check/index.vue'), meta: { title: '库存盘点' } },
      { path: 'inventory/transfer', name: 'InventoryTransfer', component: () => import('@/views/inventory/transfer/index.vue'), meta: { title: '库存调拨' } },
      { path: 'inventory/aging', name: 'InventoryAging', component: () => import('@/views/inventory/aging/index.vue'), meta: { title: '库龄呆滞分析' } },

      /* ===== 质量管理 ===== */
      { path: 'quality/incoming', name: 'IncomingInspection', component: () => import('@/views/quality/IncomingInspection.vue'), meta: { title: 'IQC来料检' } },
      { path: 'quality/process', name: 'ProcessInspection', component: () => import('@/views/quality/ProcessInspection.vue'), meta: { title: 'IPQC过程检' } },
      { path: 'quality/ncr', name: 'QualityNcr', component: () => import('@/views/quality/ncr/index.vue'), meta: { title: '不合格品处理' } },
      { path: 'quality/oqc', name: 'QualityOqc', component: () => import('@/views/quality/OqcInspection.vue'), meta: { title: 'OQC检验' } },
      { path: 'quality/rework-order', name: 'ReworkOrder', component: () => import('@/views/quality/rework-order/index.vue'), meta: { title: '返工工单' } },
      { path: 'quality/gauge', name: 'QualityGauge', component: () => import('@/views/quality/gauge/index.vue'), meta: { title: '量具管理' } },
      { path: 'quality/spc', name: 'QualitySpc', component: () => import('@/views/quality/spc/index.vue'), meta: { title: 'SPC分析' } },

      /* ===== 设备管理 ===== */
      { path: 'equipment/list', name: 'EquipmentList', component: () => import('@/views/equipment/EquipmentList.vue'), meta: { title: '设备台账' } },
      { path: 'equipment/check', name: 'EquipmentCheck', component: () => import('@/views/equipment/EquipmentCheck.vue'), meta: { title: '设备点检' } },
      { path: 'equipment/patrol', name: 'EquipmentPatrol', component: () => import('@/views/equipment/EquipmentPatrol.vue'), meta: { title: '设备巡检' } },
      { path: 'equipment/maintenance', name: 'EquipmentMaintenance', component: () => import('@/views/equipment/EquipmentMaintenance.vue'), meta: { title: '设备保养' } },
      { path: 'equipment/spare-parts', name: 'EquipmentSpareParts', component: () => import('@/views/equipment/spare-parts/index.vue'), meta: { title: '备件管理' } },
      { path: 'equipment/repair', name: 'EquipmentRepair', component: () => import('@/views/equipment/repair/index.vue'), meta: { title: '设备维修工单' } },

      /* ===== 基础数据 ===== */
	  { path: 'basic-data/material-category', name: 'BasicDataMaterialCategory', component: () => import('@/views/basic-data/MaterialCategory.vue'), meta: { title: '物料分类' } },
      { path: 'basic-data/material', name: 'BasicDataMaterial', component: () => import('@/views/basic-data/Material.vue'), meta: { title: '物料管理' } },
	  { path: 'basic-data/bom', name: 'BasicDataBom', component: () => import('@/views/basic-data/bom/index.vue'), meta: { title: 'BOM管理' } },
      { path: 'basic-data/equipment', name: 'BasicDataEquipment', component: () => import('@/views/basic-data/Equipment.vue'), meta: { title: '设备管理' } },
      { path: 'basic-data/equipment-category', name: 'BasicDataEquipmentCategory', component: () => import('@/views/basic-data/EquipmentCategory.vue'), meta: { title: '设备分类' } },
      { path: 'basic-data/inspection-standard', name: 'BasicDataInspectionStandard', component: () => import('@/views/basic-data/InspectionStandard.vue'), meta: { title: '检验标准' } },
      { path: 'basic-data/sampling-rule', name: 'BasicDataSamplingRule', component: () => import('@/views/basic-data/SamplingRule.vue'), meta: { title: '抽样规则' } },
      { path: 'basic-data/equipment-check-config', name: 'BasicDataEquipmentCheck', component: () => import('@/views/basic-data/EquipmentCheckConfig.vue'), meta: { title: '设备点检配置' } },
      { path: 'basic-data/equipment-patrol-config', name: 'BasicDataEquipmentPatrol', component: () => import('@/views/basic-data/EquipmentPatrolConfig.vue'), meta: { title: '设备巡检配置' } },
      { path: 'basic-data/equipment-maintenance-def', name: 'BasicDataEquipmentMaintenance', component: () => import('@/views/basic-data/EquipmentMaintenanceDef.vue'), meta: { title: '设备维保定义' } },
      { path: 'basic-data/mold-check-maint-item', name: 'MoldCheckMaintItem', component: () => import('@/views/basic-data/MoldCheckMaintItem.vue'), meta: { title: '上下模点检保养项' } },
      { path: 'basic-data/mold-cycle-maint-def', name: 'MoldCycleMaintDef', component: () => import('@/views/basic-data/MoldCycleMaintDef.vue'), meta: { title: '模具周期保养定义' } },
	  { path: 'basic-data/transport-box', name: 'BasicDataTransportBox', component: () => import('@/views/basic-data/TransportBox.vue'), meta: { title: '周转箱定义' } },
	  { path: 'basic-data/employee', name: 'BasicDataEmployee', component: () => import('@/views/basic-data/Employee.vue'), meta: { title: '员工档案' } },
      { path: 'basic-data/mold-category', name: 'MoldCategory', component: () => import('@/views/basic-data/MoldCategory.vue'), meta: { title: '模具分类' } },
	  { path: 'basic-data/mold-location', name: 'MoldLocation', component: () => import('@/views/basic-data/MoldLocation.vue'), meta: { title: '模具库位' } },
	  { path: 'basic-data/print-template', name: 'PrintTemplate', component: () => import('@/views/basic-data/print-template/index.vue'), meta: { title: '打印模板' } },
 

      /* ===== 系统管理 ===== */
      { path: 'system/user', name: 'SystemUser', component: () => import('@/views/system/User.vue'), meta: { title: '用户管理' } },
      { path: 'system/role', name: 'SystemRole', component: () => import('@/views/system/Role.vue'), meta: { title: '角色权限' } },
      { path: 'system/log', name: 'SystemLog', component: () => import('@/views/system/Log.vue'), meta: { title: '操作日志' } },
      { path: 'system/department', name: 'SystemDepartment', component: () => import('@/views/system/department/index.vue'), meta: { title: '部门管理' } },
      { path: 'system/params', name: 'SystemParams', component: () => import('@/views/system/params/index.vue'), meta: { title: '控制参数' } },

      /* ===== 业务报表 ===== */
      { path: 'reports/completion', name: 'ReportCompletion', component: () => import('@/views/reports/completion/index.vue'), meta: { title: '工单完工统计' } },
      { path: 'reports/quality', name: 'ReportQuality', component: () => import('@/views/reports/quality/index.vue'), meta: { title: '质量统计报表' } },
      { path: 'reports/stock', name: 'ReportStock', component: () => import('@/views/reports/stock/index.vue'), meta: { title: '库存周转报表' } },

      /* ===== ESOP ===== */
      { path: 'esop', name: 'Esop', component: () => import('@/views/esop/index.vue'), meta: { title: 'SOP管理' } },
      { path: 'esop/line-board', name: 'EsopLineBoard', component: () => import('@/views/esop/line-board/index.vue'), meta: { title: '产线ESOP看板' } },

      /* ===== 安灯 ===== */
      { path: 'andon', name: 'Andon', component: () => import('@/views/andon/index.vue'), meta: { title: '安灯管理' } },

      /* ===== 生产看板 ===== */
      { path: 'dashboard/production', name: 'ProductionBoard', component: () => import('@/views/dashboard/production/index.vue'), meta: { title: '生产看板' } },
      { path: 'dashboard/performance', name: 'PerformanceBoard', component: () => import('@/views/dashboard/performance.vue'), meta: { title: '员工绩效' } },

      /* ===== 预警通知 ===== */
      { path: 'alert', name: 'AlertCenter', component: () => import('@/views/alert/index.vue'), meta: { title: '预警通知' } },

      /* ===== 工装模具 ===== */
      { path: 'tooling', name: 'Tooling', component: () => import('@/views/tooling/index.vue'), meta: { title: '模具台账' } },
      { path: 'tooling/record', name: 'ToolingRecord', component: () => import('@/views/tooling/record/index.vue'), meta: { title: '上机/下机记录' } },
      { path: 'tooling/check', name: 'ToolingCheck', component: () => import('@/views/tooling/check/index.vue'), meta: { title: '模具点检' } },
      { path: 'tooling/maintenance', name: 'ToolingMaintenance', component: () => import('@/views/tooling/maintenance/index.vue'), meta: { title: '维保计划' } },

      /* ===== 生产追溯 ===== */
      { path: 'traceability', name: 'Traceability', component: () => import('@/views/traceability/index.vue'), meta: { title: '生产追溯' } },

      /* ===== 404 ===== */
      { path: ':pathMatch(.*)*', redirect: '/dashboard' },
    ],
  },
  ...mobileRoutes,
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
