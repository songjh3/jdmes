import * as d from '../mock/data'

function ok(list) { return Promise.resolve({ records: list, total: list.length }) }
function done() { return Promise.resolve({}) }
function now() { return new Date().toISOString().replace('T', ' ').substring(0, 19) }

/* ========== 来料检验 ========== */
export function getIncomingInspectionList(params) {
  let list = [...d.mockIncomingInspectionList]
  if (params?.checkNo) list = list.filter(r => r.checkNo.includes(params.checkNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  if (params?.supplier) list = list.filter(r => r.supplier.includes(params.supplier))
  if (params?.checkResult) list = list.filter(r => r.checkResult === params.checkResult)
  if (params?.result) list = list.filter(r => r.checkResult === params.result)
  return ok(list)
}
export function createIncomingInspection(data) {
  const record = { ...data, id: Date.now() }
  d.mockIncomingInspectionList.push(record)
  // 来料检验不合格时自动生成NCR
  autoCreateNcrOnFail(record, '来料')
  return done()
}

/* ===== 通用：检验不合格时自动生成NCR ===== */
function autoCreateNcrOnFail(checkRecord, checkType) {
  if (!checkRecord || (checkRecord.checkResult !== '不合格' && checkRecord.result !== '不合格')) return
  const existing = d.mockNcrList.find(n => n.sourceCheckNo === checkRecord.checkNo)
  if (existing) return // 避免重复生成
  d.mockNcrList.push({
    id: Date.now(), ncrNo: `NCR${String(Date.now()).slice(-8)}`,
    sourceCheckNo: checkRecord.checkNo, workOrder: checkRecord.workOrder || '',
    materialNo: checkRecord.materialNo || '', materialName: checkRecord.materialName || '',
    defectDesc: `${checkType}检验不合格`, defectQty: checkRecord.qty || 1,
    action: '', actionType: '', handler: '', remark: '', status: '待处理', createTime: now(),
  })
}

/* ========== 过程检验 ========== */
export function getProcessInspectionList(params) {
  let list = [...d.mockProcessInspectionList]
  if (params?.checkNo) list = list.filter(r => r.checkNo.includes(params.checkNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  if (params?.workOrder) list = list.filter(r => r.workOrder.includes(params.workOrder))
  if (params?.checkType) list = list.filter(r => r.checkType === params.checkType)
  if (params?.result) list = list.filter(r => r.result === params.result)
  return ok(list)
}
export function createProcessInspection(data) { d.mockProcessInspectionList.push({ ...data, id: Date.now() }); return done() }
export function saveInspectionReport(id, data) {
  const r = d.mockProcessInspectionList.find(o => o.id === id)
  if (r) { Object.assign(r, data); autoCreateNcrOnFail(r, '过程') }
  return done()
}

/* ========== OQC检验 ========== */
export function getOqcInspectionList(params) {
  let list = [...d.mockOqcInspectionList]
  if (params?.checkNo) list = list.filter(r => r.checkNo.includes(params.checkNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  if (params?.checkResult) list = list.filter(r => r.checkResult === params.checkResult)
  if (params?.result) list = list.filter(r => r.checkResult === params.result)
  return ok(list)
}
export function createOqcInspection(data) { d.mockOqcInspectionList.push({ ...data, id: Date.now() }); return done() }
export function saveOqcReport(id, data) {
  const r = d.mockOqcInspectionList.find(o => o.id === id)
  if (r) { Object.assign(r, data); autoCreateNcrOnFail(r, 'OQC') }
  return done()
}

/* ========== 检验配置 ========== */
export function getInspectionConfigList() { return ok(d.mockInspectionConfigList) }
export function createInspectionConfig(data) { d.mockInspectionConfigList.push({ ...data, id: Date.now() }); return done() }
export function updateInspectionConfig(id, data) { const i = d.mockInspectionConfigList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockInspectionConfigList[i], data); return done() }
export function deleteInspectionConfig(id) { const i = d.mockInspectionConfigList.findIndex(r => r.id === id); if (i >= 0) d.mockInspectionConfigList.splice(i, 1); return done() }

/* ========== 不合格品处理 ========== */
export function getNcrList(params) {
  let list = [...d.mockNcrList]
  if (params?.ncrNo) list = list.filter(r => r.ncrNo.includes(params.ncrNo))
  if (params?.sourceCheckNo) list = list.filter(r => r.sourceCheckNo.includes(params.sourceCheckNo))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createNcr(data) { d.mockNcrList.push({ ...data, id: Date.now() }); return done() }
export function updateNcr(id, data) { const i = d.mockNcrList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockNcrList[i], data); return done() }

/* ========== 返工工单 ========== */
export function createReworkOrder(data) {
  const reworkNo = `RW${String(Date.now()).slice(-8)}`
  d.mockReworkOrderList.push({
    id: Date.now(),
    reworkOrderNo: reworkNo,
    originalOrderNo: data.originalOrderNo || '',
    ncrNo: data.ncrNo || '',
    materialNo: data.materialNo || '',
    materialName: data.materialName || '',
    qty: data.qty || 1,
    status: '待派工',
    createTime: now(),
  })
  return done()
}
export function getReworkOrderList(params) {
  let list = [...d.mockReworkOrderList]
  if (params?.reworkOrderNo) list = list.filter(r => r.reworkOrderNo.includes(params.reworkOrderNo))
  if (params?.originalOrderNo) list = list.filter(r => r.originalOrderNo.includes(params.originalOrderNo))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}

/* ========== 拒收扣库存 ========== */
export function rejectInventory(data) {
  // 扣减库存
  const invItem = d.mockInventoryList.find(i => i.materialNo === data.materialNo)
  if (invItem) {
    invItem.stock = Math.max(0, invItem.stock - (data.qty || 0))
  }
  // 写入库存日志
  d.mockInventoryLogList.unshift({
    id: Date.now(),
    createTime: now(),
    docNo: `OUT${String(Date.now()).slice(-8)}`,
    bizType: '报废出库',
    materialNo: data.materialNo,
    materialName: data.materialName,
    warehouse: data.warehouse || '原材料仓',
    qty: -(data.qty || 0),
    balance: invItem ? invItem.stock : 0,
    orderNo: data.ncrNo || '',
    operator: data.operator || '系统',
  })
  return done()
}

/* ========== 量具管理 ========== */
export function getGaugeList(params) {
  let list = [...d.mockGaugeList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createGauge(data) { d.mockGaugeList.push({ ...data, id: Date.now() }); return done() }
export function updateGauge(id, data) { const i = d.mockGaugeList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockGaugeList[i], data); return done() }
export function deleteGauge(id) { const i = d.mockGaugeList.findIndex(r => r.id === id); if (i >= 0) d.mockGaugeList.splice(i, 1); return done() }

/* ========== SPC 过程分析 ========== */
export function getSpcDataList(params) {
  let list = [...d.mockSpcDataList]
  if (params?.materialNo) list = list.filter(r => r.materialNo.includes(params.materialNo))
  return ok(list)
}
