import MobileLayout from './MobileLayout.vue'

const mobileRoutes = [
  {
    path: '/mobile/login',
    name: 'MobileLogin',
    component: () => import('./views/Login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/mobile',
    component: MobileLayout,
    redirect: '/mobile/home',
    children: [
      { path: 'home', name: 'MobileHome', component: () => import('./views/Home.vue'), meta: { title: '移动工位' } },
      { path: 'pre-report', name: 'MobilePreReport', component: () => import('./views/PreReport.vue'), meta: { title: '前工序报工', back: true } },
      { path: 'pre-report-detail', name: 'MobilePreReportDetail', component: () => import('./views/PreReportDetail.vue'), meta: { title: '工单报工', back: true } },
      { path: 'asm-station', name: 'MobileAsmStation', component: () => import('./views/AsmStation.vue'), meta: { title: '总装过站', back: true } },
      { path: 'asm-keypart', name: 'MobileAsmKeypart', component: () => import('./views/AsmKeypart.vue'), meta: { title: '关键件换绑', back: true } },
      { path: 'quality-check', name: 'MobileQualityCheck', component: () => import('./views/QualityCheck.vue'), meta: { title: '质检报检', back: true } },
      { path: 'equipment-check', name: 'MobileEquipmentCheck', component: () => import('./views/EquipmentCheck.vue'), meta: { title: '设备点检', back: true } },
      { path: 'equipment-patrol', name: 'MobileEquipmentPatrol', component: () => import('./views/EquipmentPatrol.vue'), meta: { title: '设备巡检', back: true } },
      { path: 'equipment-maintenance', name: 'MobileEquipmentMaintenance', component: () => import('./views/EquipmentMaintenance.vue'), meta: { title: '设备保养', back: true } },
      { path: 'mold-maintenance', name: 'MobileMoldMaintenance', component: () => import('./views/MoldMaintenance.vue'), meta: { title: '模具保养', back: true } },
      { path: 'andon-call', name: 'MobileAndonCall', component: () => import('./views/AndonCall.vue'), meta: { title: '安灯呼叫', back: true } },
      { path: 'traceability', name: 'MobileTraceability', component: () => import('./views/Traceability.vue'), meta: { title: '产品追溯', back: true } },
      { path: 'material-issue', name: 'MobileMaterialIssue', component: () => import('./views/MaterialIssue.vue'), meta: { title: '生产发料', back: true } },
    ],
  },
]

export default mobileRoutes
