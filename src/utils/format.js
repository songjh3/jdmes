import dayjs from 'dayjs'

/** 格式化日期 */
export function formatDate(date, format = 'YYYY-MM-DD') {
  return date ? dayjs(date).format(format) : ''
}

/** 格式化日期时间 */
export function formatDateTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
  return date ? dayjs(date).format(format) : ''
}

/** 格式化金额/数量 (千分位) */
export function formatNumber(num, decimals = 2) {
  const n = Number(num)
  if (isNaN(n)) return '-'
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: decimals })
}
