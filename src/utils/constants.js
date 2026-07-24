/* ========== 生产状态 ========== */
export const PLAN_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '计划中', value: '计划中' },
  { label: '执行中', value: '执行中' },
  { label: '已完成', value: '已完成' },
  { label: '已取消', value: '已取消' },
]

export const ORDER_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '待派工', value: '待派工' },
  { label: '生产中', value: '生产中' },
  { label: '已完工', value: '已完工' },
  { label: '已暂停', value: '已暂停' },
  { label: '已取消', value: '已取消' },
]

/* ========== 启用/禁用状态 ========== */
export const STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '启用', value: '启用' },
  { label: '禁用', value: '禁用' },
]

/* ========== 检验类型 ========== */
export const INSPECTION_TYPE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '首检', value: '首检' },
  { label: '巡检', value: '巡检' },
  { label: '抽检', value: '抽检' },
  { label: '全检', value: '全检' },
]

/* ========== 检验结果 ========== */
export const INSPECTION_RESULT_OPTIONS = [
  { label: '全部', value: '' },
  { label: '合格', value: '合格' },
  { label: '不合格', value: '不合格' },
  { label: '待判定', value: '待判定' },
]

/* ========== 工单类型 ========== */
export const ORDER_TYPE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '标准生产', value: '标准生产' },
  { label: '返工生产', value: '返工生产' },
]

/* ========== 物料类型 ========== */
export const MATERIAL_TYPE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '原材料', value: '原材料' },
  { label: '半成品', value: '半成品' },
  { label: '成品', value: '成品' },
  { label: '辅料', value: '辅料' },
]

/* ========== 设备状态 ========== */
export const EQUIP_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '运行中', value: '运行中' },
  { label: '待机', value: '待机' },
  { label: '维修中', value: '维修中' },
  { label: '已停机', value: '已停机' },
]

/* ========== 点检状态 ========== */
export const CHECK_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '已完成', value: '已完成' },
  { label: '未完成', value: '未完成' },
  { label: '异常', value: '异常' },
]

/* ========== 状态颜色映射 ========== */
export const STATUS_COLOR_MAP = {
  '计划中': 'blue',
  '执行中': 'processing',
  '生产中': 'processing',
  '待派工': 'orange',
  '已完成': 'success',
  '已完工': 'success',
  '已取消': 'default',
  '已暂停': 'warning',
  '启用': 'success',
  '禁用': 'default',
  '合格': 'success',
  '不合格': 'error',
  '待判定': 'warning',
  '正常': 'success',
  '异常': 'error',
  '运行中': 'success',
  '待机': 'default',
  '维修中': 'warning',
  '已停机': 'error',
  '未完成': 'orange',
  '使用中': 'processing',
  '待保养': 'warning',
  '已保养': 'success',
}
