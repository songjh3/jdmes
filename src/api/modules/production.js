import * as d from '../mock/data'

function ok(list) { return Promise.resolve({ records: list, total: list.length }) }
function done() { return Promise.resolve({}) }
function now() { return new Date().toISOString().replace('T', ' ').substring(0, 19) }

/* ===== 通用：工单开工时扣减BOM子件库存 ===== */
function deductBomOnStart(order) {
  if (!order) return
  const boms = d.mockBomList.filter(b => b.productNo === order.materialNo && b.status === '启用')
  boms.forEach(bom => {
    ;(bom.items || []).forEach(item => {
      const needQty = item.qty * (order.qty || 1)
      // 扣减库存
      const invItem = d.mockInventoryList.find(i => i.materialNo === item.materialNo)
      const newStock = invItem ? Math.max(0, invItem.stock - needQty) : 0
      if (invItem) {
        invItem.stock = newStock
      } else {
        d.mockInventoryList.push({ id: Date.now() + Math.random(), materialNo: item.materialNo, materialName: item.materialName, category: '原材料', spec: '', warehouse: '原材料仓', location: 'L00001', batchNo: '', stock: 0, safeStock: 0, unit: '件' })
      }
      // 写入库存日志
      d.mockInventoryLogList.unshift({
        id: Date.now() + Math.random(), createTime: now(), docNo: `OUT${String(Date.now()).slice(-8)}`,
        bizType: '开工扣料', materialNo: item.materialNo, materialName: item.materialName,
        warehouse: '原材料仓', qty: -needQty, balance: newStock,
        orderNo: order.orderNo, operator: '系统',
      })
    })
  })
}

/* ===== 通用：工单开工时自动触发首检 ===== */
function triggerFirstInspectionOnStart(order) {
  if (!order) return
  // 查找匹配的检验配置
  const configs = d.mockInspectionConfigList.filter(c =>
    c.status === '启用' && c.inspectionType === '过程检验' &&
    (c.matchValue === order.materialNo || c.matchType === '物料分类')
  )
  if (configs.length === 0) return
  // 生成首检单
  d.mockProcessInspectionList.push({
    id: Date.now(), checkNo: `PQC${String(Date.now()).slice(-8)}`,
    checkType: '首检', checkStatus: '检验中', workOrder: order.orderNo,
    materialNo: order.materialNo, materialName: order.materialName,
    spec: order.spec || '', qty: order.qty, process: order.section || order.line || '',
    result: '待判定', method: '全检', factory: order.workshop || '',
  })
}

/* ========== 前工序计划 ========== */
export function getPreProcessPlanList(params) {
  let list = [...d.mockPreProcessPlanList]
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  if (params?.status) list = list.filter(r => r.status === params.status)
  if (params?.creator) list = list.filter(r => r.creator.includes(params.creator))
  return ok(list)
}
export function createPreProcessPlan(data) { d.mockPreProcessPlanList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessPlan(id, data) { const i = d.mockPreProcessPlanList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessPlanList[i], data); return done() }
export function deletePreProcessPlan(id) { const i = d.mockPreProcessPlanList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessPlanList.splice(i, 1); return done() }

/* ========== 前工序工单 ========== */
export function getPreProcessWorkOrderList(params) {
  let list = [...d.mockPreProcessWorkOrderList]
  if (params?.orderNo) list = list.filter(r => r.orderNo.includes(params.orderNo))
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  if (params?.orderType) list = list.filter(r => r.orderType === params.orderType)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createPreProcessWorkOrder(data) { d.mockPreProcessWorkOrderList.push({ ...data, id: Date.now() }); return done() }
export function batchReleaseOrders(ids) {
  ids.forEach(id => { const r = d.mockPreProcessWorkOrderList.find(o => o.id === id); if (r && r.status === '待派工') r.status = '已发布' })
  return done()
}
export function batchStartOrders(ids) {
  ids.forEach(id => {
    const r = d.mockPreProcessWorkOrderList.find(o => o.id === id)
    if (r && r.status === '已发布') {
      r.status = '生产中'
      deductBomOnStart(r)       // P0: 扣减BOM子件库存
      triggerFirstInspectionOnStart(r) // P1: 自动触发首检
    }
  })
  return done()
}
export function batchSuspendOrders(ids) {
  ids.forEach(id => { const r = d.mockPreProcessWorkOrderList.find(o => o.id === id); if (r && r.status === '生产中') r.status = '已暂停' })
  return done()
}
export function batchForceCloseOrders(ids) {
  ids.forEach(id => { const r = d.mockPreProcessWorkOrderList.find(o => o.id === id); if (r && ['待派工', '已发布', '生产中', '已挂起', '已暂停'].includes(r.status)) r.status = '已取消' })
  return done()
}

/* ========== 前工序车间 ========== */
export function getPreProcessWorkshopList(params) {
  let list = [...d.mockPreProcessWorkshopList]
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createPreProcessWorkshop(data) { d.mockPreProcessWorkshopList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessWorkshop(id, data) { const i = d.mockPreProcessWorkshopList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessWorkshopList[i], data); return done() }
export function deletePreProcessWorkshop(id) { const i = d.mockPreProcessWorkshopList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessWorkshopList.splice(i, 1); return done() }

/* ========== 前工序工段 ========== */
export function getPreProcessSectionList(params) {
  let list = [...d.mockPreProcessSectionList]
  if (params?.workshop) list = list.filter(r => r.workshop === params.workshop)
  return ok(list)
}
export function createPreProcessSection(data) { d.mockPreProcessSectionList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessSection(id, data) { const i = d.mockPreProcessSectionList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessSectionList[i], data); return done() }
export function deletePreProcessSection(id) { const i = d.mockPreProcessSectionList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessSectionList.splice(i, 1); return done() }

/* ========== 前工序班组 ========== */
export function getPreProcessTeamList(params) {
  let list = [...d.mockPreProcessTeamList]
  if (params?.section) list = list.filter(r => r.section === params.section)
  return ok(list)
}
export function createPreProcessTeam(data) { d.mockPreProcessTeamList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessTeam(id, data) { const i = d.mockPreProcessTeamList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessTeamList[i], data); return done() }
export function deletePreProcessTeam(id) { const i = d.mockPreProcessTeamList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessTeamList.splice(i, 1); return done() }

/* ========== 前工序产线/工站 ========== */
export function getPreProcessLineList() { return ok(d.mockPreProcessLineList) }
export function createPreProcessLine(data) { d.mockPreProcessLineList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessLine(id, data) { const i = d.mockPreProcessLineList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessLineList[i], data); return done() }
export function deletePreProcessLine(id) { const i = d.mockPreProcessLineList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessLineList.splice(i, 1); return done() }
export function getPreProcessWorkstationList() { return ok(d.mockPreProcessWorkstationList) }
export function createPreProcessWorkstation(data) { d.mockPreProcessWorkstationList.push({ ...data, id: Date.now() }); return done() }
export function updatePreProcessWorkstation(id, data) { const i = d.mockPreProcessWorkstationList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockPreProcessWorkstationList[i], data); return done() }
export function deletePreProcessWorkstation(id) { const i = d.mockPreProcessWorkstationList.findIndex(r => r.id === id); if (i >= 0) d.mockPreProcessWorkstationList.splice(i, 1); return done() }

/* ========== 前工序条码 ========== */
export function getPreProcessBarcodeList() { return ok(d.mockPreProcessBarcodeList) }
export function generatePreProcessBarcode() { return done() }

/* ========== 前工序过站记录 ========== */
export function getPreProcessRecordList(params) {
  let list = [...d.mockPreProcessRecordList]
  if (params?.orderNo) list = list.filter(r => r.orderNo.includes(params.orderNo))
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  return ok(list)
}

/* ========== 总装计划 ========== */
export function getAssemblyPlanList(params) {
  let list = [...d.mockAssemblyPlanList]
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}

/* ========== 总装工单 ========== */
export function getAssemblyWorkOrderList(params) {
  let list = [...d.mockAssemblyWorkOrderList]
  if (params?.orderNo) list = list.filter(r => r.orderNo.includes(params.orderNo))
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  if (params?.orderType) list = list.filter(r => r.orderType === params.orderType)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createAssemblyWorkOrder(data) { d.mockAssemblyWorkOrderList.push({ ...data, id: Date.now() }); return done() }
export function batchReleaseOrdersAssembly(ids) {
  ids.forEach(id => { const r = d.mockAssemblyWorkOrderList.find(o => o.id === id); if (r && r.status === '待派工') r.status = '已发布' })
  return done()
}
export function batchStartOrdersAssembly(ids) {
  ids.forEach(id => {
    const r = d.mockAssemblyWorkOrderList.find(o => o.id === id)
    if (r && r.status === '已发布') {
      r.status = '生产中'
      deductBomOnStart(r)       // P0: 扣减BOM子件库存
      triggerFirstInspectionOnStart(r) // P1: 自动触发首检
    }
  })
  return done()
}
export function batchSuspendOrdersAssembly(ids) {
  ids.forEach(id => { const r = d.mockAssemblyWorkOrderList.find(o => o.id === id); if (r && r.status === '生产中') r.status = '已暂停' })
  return done()
}
export function batchForceCloseOrdersAssembly(ids) {
  ids.forEach(id => { const r = d.mockAssemblyWorkOrderList.find(o => o.id === id); if (r && ['待派工', '已发布', '生产中', '已挂起', '已暂停'].includes(r.status)) r.status = '已取消' })
  return done()
}

/* ========== 总装车间/产线/工站/班组 ========== */
export function getAssemblyWorkshopList(params) {
  let list = [...d.mockAssemblyWorkshopList]
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createAssemblyWorkshop(data) { d.mockAssemblyWorkshopList.push({ ...data, id: Date.now() }); return done() }
export function updateAssemblyWorkshop(id, data) { const i = d.mockAssemblyWorkshopList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockAssemblyWorkshopList[i], data); return done() }
export function deleteAssemblyWorkshop(id) { const i = d.mockAssemblyWorkshopList.findIndex(r => r.id === id); if (i >= 0) d.mockAssemblyWorkshopList.splice(i, 1); return done() }
export function getAssemblySectionList() { return ok([]) }
export function createAssemblySection() { return done() }
export function updateAssemblySection() { return done() }
export function deleteAssemblySection() { return done() }
export function getAssemblyTeamList() { return ok(d.mockAssemblyTeamList) }
export function createAssemblyTeam(data) { d.mockAssemblyTeamList.push({ ...data, id: Date.now() }); return done() }
export function updateAssemblyTeam(id, data) { const i = d.mockAssemblyTeamList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockAssemblyTeamList[i], data); return done() }
export function deleteAssemblyTeam(id) { const i = d.mockAssemblyTeamList.findIndex(r => r.id === id); if (i >= 0) d.mockAssemblyTeamList.splice(i, 1); return done() }
export function getAssemblyLineList() { return ok(d.mockAssemblyLineList) }
export function createAssemblyLine(data) { d.mockAssemblyLineList.push({ ...data, id: Date.now() }); return done() }
export function updateAssemblyLine(id, data) { const i = d.mockAssemblyLineList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockAssemblyLineList[i], data); return done() }
export function deleteAssemblyLine(id) { const i = d.mockAssemblyLineList.findIndex(r => r.id === id); if (i >= 0) d.mockAssemblyLineList.splice(i, 1); return done() }
export function getAssemblyWorkstationList() { return ok(d.mockAssemblyWorkstationList) }
export function createAssemblyWorkstation(data) { d.mockAssemblyWorkstationList.push({ ...data, id: Date.now() }); return done() }
export function updateAssemblyWorkstation(id, data) { const i = d.mockAssemblyWorkstationList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockAssemblyWorkstationList[i], data); return done() }
export function deleteAssemblyWorkstation(id) { const i = d.mockAssemblyWorkstationList.findIndex(r => r.id === id); if (i >= 0) d.mockAssemblyWorkstationList.splice(i, 1); return done() }

/* ========== 总装条码 ========== */
export function getAssemblyBarcodeList(params) {
  let list = [...d.mockAssemblyBarcodeList]
  if (params?.workOrder) list = list.filter(r => r.workOrder === params.workOrder)
  return ok(list)
}
export function generateAssemblyBarcode(data) {
  for (let i = 0; i < (data.qty || 0); i++) {
    d.mockAssemblyBarcodeList.push({
      id: Date.now() + i, barcode: `AS${String(Date.now()).slice(-8)}${String(i + 1).padStart(2, '0')}`,
      workOrder: data.workOrder, materialNo: data.materialNo, materialName: data.materialName,
      createTime: now(), printTime: '', onlineFlag: false, offlineFlag: false,
    })
  }
  return done()
}

/* ========== 总装过站记录 ========== */
export function getAssemblyRecordList(params) {
  let list = [...d.mockAssemblyRecordList]
  if (params?.barcode) list = list.filter(r => r.barcode.includes(params.barcode))
  if (params?.workOrder) list = list.filter(r => r.workOrder.includes(params.workOrder))
  if (params?.material) list = list.filter(r => r.materialName.includes(params.material) || r.materialNo.includes(params.material))
  return ok(list)
}

/* ========== 总装关键件/替换记录 ========== */
export function getAssemblyKeyPartList(params) {
  let list = [...d.mockAssemblyKeyPartList]
  if (params?.workOrder) list = list.filter(r => r.workOrder.includes(params.workOrder))
  if (params?.productNo) list = list.filter(r => r.productNo.includes(params.productNo))
  if (params?.partNo) list = list.filter(r => r.partNo.includes(params.partNo))
  if (params?.partName) list = list.filter(r => r.partName.includes(params.partName))
  return ok(list)
}
export function getAssemblyKeyPartReplaceList(params) {
  let list = [...d.mockAssemblyKeyPartReplaceList]
  if (params?.workOrder) list = list.filter(r => r.workOrder.includes(params.workOrder))
  return ok(list)
}

/* ========== 生产日报（从工单数据聚合）========== */
export function getDailyReportList(params) {
  const ppList = d.mockPreProcessWorkOrderList.map(r => ({
    date: r.createTime?.substring(0, 10) || '', orderNo: r.orderNo, materialName: r.materialName,
    type: '前工序', planQty: r.qty, actualQty: r.completedQty,
    defectQty: Math.round(r.qty * 0.02), rate: r.qty ? Math.round(r.completedQty / r.qty * 1000) / 10 : 0,
  }))
  const asmList = d.mockAssemblyWorkOrderList.map(r => ({
    date: r.createTime?.substring(0, 10) || '', orderNo: r.orderNo, materialName: r.materialName,
    type: '总装', planQty: r.qty, actualQty: r.completedQty,
    defectQty: Math.round(r.qty * 0.01), rate: r.qty ? Math.round(r.completedQty / r.qty * 1000) / 10 : 0,
  }))
  let list = [...ppList, ...asmList]
  if (params?.date) {
    const dateStr = typeof params.date === 'string' ? params.date : params.date?.format?.('YYYY-MM-DD') || ''
    if (dateStr) list = list.filter(r => r.date === dateStr)
  }
  if (params?.type) list = list.filter(r => r.type === params.type)
  return ok(list)
}

/* ========== 工单报工（含库存入库 + 完工倒冲）========== */
export function reportWorkOrderComplete(data) {
  const wo = [...d.mockPreProcessWorkOrderList, ...d.mockAssemblyWorkOrderList].find(o => o.orderNo === data.orderNo)
  // 超出工单剩余数量的报工数量不入库
  const doneQty = wo ? (wo.completedQty || 0) : 0
  const remaining = wo ? Math.max(0, wo.qty - doneQty) : Infinity
  const inQty = Math.min(data.qty || 1, remaining)
  if (wo) {
    wo.completedQty = doneQty + inQty
    if (wo.completedQty >= wo.qty) wo.status = '已完工'
  }
  if (inQty > 0) {
    // 完工入库
    const invItem = d.mockInventoryList.find(i => i.materialNo === data.materialNo)
    const balance = invItem ? invItem.stock + inQty : inQty
    d.mockInventoryLogList.unshift({
      id: Date.now() + Math.random(), createTime: now(), docNo: `IN${String(Date.now()).slice(-8)}`,
      bizType: '完工入库', materialNo: data.materialNo, materialName: data.materialName,
      warehouse: data.workshop === '总装车间' ? '成品仓' : '半成品仓',
      qty: inQty, balance, orderNo: data.orderNo, operator: '系统',
    })
    if (invItem) { invItem.stock += inQty }
    else {
      d.mockInventoryList.push({ id: Date.now() + Math.random(), materialNo: data.materialNo, materialName: data.materialName, category: '半成品', spec: '', warehouse: data.workshop === '总装车间' ? '成品仓' : '半成品仓', location: 'L99999', batchNo: data.batchNo || data.orderNo, stock: inQty, safeStock: 0, unit: '件' })
    }
    // ===== 完工倒冲：根据BOM自动扣减子件库存 =====
    backflushMaterial(wo || data, inQty, data.batchNo || '')
  }
  return done()
}

/** 完工倒冲：查BOM → 扣库存 → 写日志 → 创建倒冲领料单 */
function backflushMaterial(order, completedQty, batchNo) {
  if (!order?.materialNo) return
  const boms = d.mockBomList.filter(b => b.productNo === order.materialNo && b.items && b.status === '启用')
  const backflushItems = []
  boms.forEach(bom => {
    ;(bom.items || []).forEach(item => {
      const consumeQty = item.qty * completedQty
      const invItem = d.mockInventoryList.find(i => i.materialNo === item.materialNo)
      const oldStock = invItem ? invItem.stock : 0
      const newStock = Math.max(0, oldStock - consumeQty)
      if (invItem) invItem.stock = newStock
      // 库存日志
      d.mockInventoryLogList.unshift({
        id: Date.now() + Math.random(), createTime: now(), docNo: `BF${String(Date.now()).slice(-8)}`,
        bizType: '完工倒冲', materialNo: item.materialNo, materialName: item.materialName,
        warehouse: '线边仓', qty: -consumeQty, balance: newStock,
        orderNo: order.orderNo || '', operator: '系统自动',
      })
      backflushItems.push({ materialNo: item.materialNo, materialName: item.materialName, consumeQty })
    })
  })
  // 生成倒冲领料单
  if (backflushItems.length > 0) {
    const totalQty = backflushItems.reduce((s, i) => s + i.consumeQty, 0)
    const names = backflushItems.map(i => i.materialName).join('、')
    d.mockIssueOrderList.unshift({
      id: Date.now() + Math.random(), docNo: `BF${String(Date.now()).slice(-8)}`,
      orderNo: order.orderNo || '', materialName: names,
      warehouse: '线边仓', qty: totalQty, issueTime: now(),
      receiver: '系统自动', status: '已领料', remark: '完工倒冲',
      issueMode: 'backflush',
      items: backflushItems,
    })
  }
}

/* ========== 批次报工记录 ========== */
export function getBatchReportList(params) {
  let list = [...d.mockBatchReportList]
  if (params?.orderNo) list = list.filter(r => r.orderNo === params.orderNo)
  if (params?.workshop) list = list.filter(r => r.workshop === params.workshop)
  if (params?.section) list = list.filter(r => r.section === params.section)
  if (params?.team) list = list.filter(r => r.team === params.team)
  // 按时间倒序
  list.sort((a, b) => (b.createTime || '').localeCompare(a.createTime || ''))
  return ok(list)
}
export function createBatchReport(data) {
  d.mockBatchReportList.push({ ...data, id: Date.now() })
  return done()
}

/* ========== 返工工单 ========== */
export function getReworkOrderList(params) {
  let list = [...d.mockReworkOrderList]
  if (params?.reworkOrderNo) list = list.filter(r => r.reworkOrderNo.includes(params.reworkOrderNo))
  if (params?.originalOrderNo) list = list.filter(r => r.originalOrderNo.includes(params.originalOrderNo))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createReworkOrder(data) {
  d.mockReworkOrderList.push({
    id: Date.now(), reworkOrderNo: `RW${String(Date.now()).slice(-8)}`,
    originalOrderNo: data.originalOrderNo || '', ncrNo: data.ncrNo || '',
    materialNo: data.materialNo || '', materialName: data.materialName || '',
    qty: data.qty || 1, status: '待派工', createTime: now(),
  })
  return done()
}

/* ========== 交接班记录 ========== */
export function getHandoverList(params) {
  let list = [...d.mockHandoverList]
  if (params?.workshop) list = list.filter(r => r.workshop.includes(params.workshop))
  if (params?.shift) list = list.filter(r => r.shift === params.shift)
  if (params?.team) list = list.filter(r => r.team.includes(params.team))
  return ok(list)
}
export function createHandover(data) {
  const record = { ...data, id: Date.now(), handoverNo: `HO${String(Date.now()).slice(-8)}`, createTime: now(), status: '已完成' }
  d.mockHandoverList.unshift(record)
  return done()
}
