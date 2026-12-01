import * as d from '../mock/data'

function ok(list) { return Promise.resolve({ records: list, total: list.length }) }
function done() { return Promise.resolve({}) }
function now() { return new Date().toISOString().replace('T', ' ').substring(0, 19) }

/* ========== 物料管理 ========== */
export function getMaterialList(params) {
  let list = [...d.mockMaterialList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.category) list = list.filter(r => r.category === params.category)
  if (params?.type) list = list.filter(r => r.type === params.type)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createMaterial(data) { d.mockMaterialList.push({ ...data, id: Date.now() }); return done() }
export function updateMaterial(id, data) { const i = d.mockMaterialList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMaterialList[i], data); return done() }
export function deleteMaterial(id) { const i = d.mockMaterialList.findIndex(r => r.id === id); if (i >= 0) d.mockMaterialList.splice(i, 1); return done() }

/* ========== 设备管理(基础数据) ========== */
export function getBasicEquipmentList() { return ok(d.mockBasicEquipmentList) }
export function createBasicEquipment(data) { d.mockBasicEquipmentList.push({ ...data, id: Date.now() }); return done() }
export function updateBasicEquipment(id, data) { const i = d.mockBasicEquipmentList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockBasicEquipmentList[i], data); return done() }
export function deleteBasicEquipment(id) { const i = d.mockBasicEquipmentList.findIndex(r => r.id === id); if (i >= 0) d.mockBasicEquipmentList.splice(i, 1); return done() }

/* ========== 物料分类 ========== */
export function getMaterialCategoryList(params) {
  let list = [...d.mockMaterialCategoryList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createMaterialCategory(data) { d.mockMaterialCategoryList.push({ ...data, id: Date.now() }); return done() }
export function updateMaterialCategory(id, data) { const i = d.mockMaterialCategoryList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMaterialCategoryList[i], data); return done() }
export function deleteMaterialCategory(id) { const i = d.mockMaterialCategoryList.findIndex(r => r.id === id); if (i >= 0) d.mockMaterialCategoryList.splice(i, 1); return done() }

/* ========== 检验标准 ========== */
export function getInspectionStandardList(params) {
  let list = [...d.mockInspectionStandardList]
  if (params?.standardNo) list = list.filter(r => r.standardNo.includes(params.standardNo))
  if (params?.categoryNo) list = list.filter(r => r.categoryNo === params.categoryNo)
  if (params?.inspectionType) list = list.filter(r => r.inspectionType === params.inspectionType)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createInspectionStandard(data) { d.mockInspectionStandardList.push({ ...data, id: Date.now() }); return done() }
export function updateInspectionStandard(id, data) { const i = d.mockInspectionStandardList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockInspectionStandardList[i], data); return done() }
export function deleteInspectionStandard(id) { const i = d.mockInspectionStandardList.findIndex(r => r.id === id); if (i >= 0) d.mockInspectionStandardList.splice(i, 1); return done() }

/* ========== 抽样规则 ========== */
export function getSamplingRuleList(params) {
  let list = [...d.mockSamplingRuleList]
  if (params?.ruleNo) list = list.filter(r => r.ruleNo.includes(params.ruleNo))
  if (params?.ruleName) list = list.filter(r => r.ruleName.includes(params.ruleName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createSamplingRule(data) { d.mockSamplingRuleList.push({ ...data, id: Date.now() }); return done() }
export function updateSamplingRule(id, data) { const i = d.mockSamplingRuleList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockSamplingRuleList[i], data); return done() }
export function deleteSamplingRule(id) { const i = d.mockSamplingRuleList.findIndex(r => r.id === id); if (i >= 0) d.mockSamplingRuleList.splice(i, 1); return done() }

/* ========== 设备点检配置 ========== */
export function getEquipmentCheckConfigList() { return ok(d.mockEquipmentCheckConfigList) }
export function createEquipmentCheckConfig(data) { d.mockEquipmentCheckConfigList.push({ ...data, id: Date.now() }); return done() }
export function updateEquipmentCheckConfig(id, data) { const i = d.mockEquipmentCheckConfigList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEquipmentCheckConfigList[i], data); return done() }
export function deleteEquipmentCheckConfig(id) { const i = d.mockEquipmentCheckConfigList.findIndex(r => r.id === id); if (i >= 0) d.mockEquipmentCheckConfigList.splice(i, 1); return done() }

/* ========== 设备巡检配置 ========== */
export function getEquipmentPatrolConfigList() { return ok(d.mockEquipmentPatrolConfigList) }
export function createEquipmentPatrolConfig(data) { d.mockEquipmentPatrolConfigList.push({ ...data, id: Date.now() }); return done() }
export function updateEquipmentPatrolConfig(id, data) { const i = d.mockEquipmentPatrolConfigList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEquipmentPatrolConfigList[i], data); return done() }
export function deleteEquipmentPatrolConfig(id) { const i = d.mockEquipmentPatrolConfigList.findIndex(r => r.id === id); if (i >= 0) d.mockEquipmentPatrolConfigList.splice(i, 1); return done() }

/* ========== 设备维保定义 ========== */
export function getEquipmentMaintenanceDefList() { return ok(d.mockEquipmentMaintenanceDefList) }
export function createEquipmentMaintenanceDef(data) { d.mockEquipmentMaintenanceDefList.push({ ...data, id: Date.now() }); return done() }
export function updateEquipmentMaintenanceDef(id, data) { const i = d.mockEquipmentMaintenanceDefList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEquipmentMaintenanceDefList[i], data); return done() }
export function deleteEquipmentMaintenanceDef(id) { const i = d.mockEquipmentMaintenanceDefList.findIndex(r => r.id === id); if (i >= 0) d.mockEquipmentMaintenanceDefList.splice(i, 1); return done() }

/* ========== 周转箱定义 ========== */
export function getTransportBoxList() { return ok(d.mockTransportBoxList) }
export function createTransportBox(data) { d.mockTransportBoxList.push({ ...data, id: Date.now() }); return done() }
export function updateTransportBox(id, data) { const i = d.mockTransportBoxList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockTransportBoxList[i], data); return done() }
export function deleteTransportBox(id) { const i = d.mockTransportBoxList.findIndex(r => r.id === id); if (i >= 0) d.mockTransportBoxList.splice(i, 1); return done() }

/* ========== 设备分类 ========== */
export function getEquipmentCategoryList(params) {
  let list = [...d.mockEquipmentCategoryList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createEquipmentCategory(data) { d.mockEquipmentCategoryList.push({ ...data, id: Date.now() }); return done() }
export function updateEquipmentCategory(id, data) { const i = d.mockEquipmentCategoryList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEquipmentCategoryList[i], data); return done() }
export function deleteEquipmentCategory(id) { const i = d.mockEquipmentCategoryList.findIndex(r => r.id === id); if (i >= 0) d.mockEquipmentCategoryList.splice(i, 1); return done() }

/* ========== 模具分类 ========== */
export function getMoldCategoryList(params) {
  let list = [...d.mockMoldCategoryList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  return ok(list)
}
export function createMoldCategory(data) { d.mockMoldCategoryList.push({ ...data, id: Date.now() }); return done() }
export function updateMoldCategory(id, data) { const i = d.mockMoldCategoryList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMoldCategoryList[i], data); return done() }
export function deleteMoldCategory(id) { const i = d.mockMoldCategoryList.findIndex(r => r.id === id); if (i >= 0) d.mockMoldCategoryList.splice(i, 1); return done() }

/* ========== 上下模点检保养项 ========== */
export function getMoldCheckMaintItemList(params) {
  let list = [...d.mockMoldCheckMaintItemList]
  if (params?.categoryNo) list = list.filter(r => r.categoryNo === params.categoryNo)
  if (params?.itemType) list = list.filter(r => r.itemType === params.itemType)
  return ok(list)
}
export function createMoldCheckMaintItem(data) { d.mockMoldCheckMaintItemList.push({ ...data, id: Date.now() }); return done() }
export function updateMoldCheckMaintItem(id, data) { const i = d.mockMoldCheckMaintItemList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMoldCheckMaintItemList[i], data); return done() }
export function deleteMoldCheckMaintItem(id) { const i = d.mockMoldCheckMaintItemList.findIndex(r => r.id === id); if (i >= 0) d.mockMoldCheckMaintItemList.splice(i, 1); return done() }

/* ========== 模具库位 ========== */
export function getMoldLocationList(params) {
  let list = [...d.mockMoldLocationList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  return ok(list)
}
export function createMoldLocation(data) { d.mockMoldLocationList.push({ ...data, id: Date.now() }); return done() }
export function updateMoldLocation(id, data) { const i = d.mockMoldLocationList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMoldLocationList[i], data); return done() }
export function deleteMoldLocation(id) { const i = d.mockMoldLocationList.findIndex(r => r.id === id); if (i >= 0) d.mockMoldLocationList.splice(i, 1); return done() }

/* ========== 模具周期保养定义 ========== */
export function getMoldCycleMaintDefList(params) {
  let list = [...d.mockMoldCycleMaintDefList]
  if (params?.categoryNo) list = list.filter(r => r.categoryNo === params.categoryNo)
  if (params?.defName) list = list.filter(r => r.defName.includes(params.defName))
  return ok(list)
}
export function createMoldCycleMaintDef(data) { d.mockMoldCycleMaintDefList.push({ ...data, id: Date.now() }); return done() }
export function updateMoldCycleMaintDef(id, data) { const i = d.mockMoldCycleMaintDefList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockMoldCycleMaintDefList[i], data); return done() }
export function deleteMoldCycleMaintDef(id) { const i = d.mockMoldCycleMaintDefList.findIndex(r => r.id === id); if (i >= 0) d.mockMoldCycleMaintDefList.splice(i, 1); return done() }

/* ========== BOM管理 ========== */
export function getBomList() { return ok(d.mockBomList) }
export function createBom(data) { d.mockBomList.push({ ...data, id: Date.now() }); return done() }
export function updateBom(id, data) { const i = d.mockBomList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockBomList[i], data); return done() }
export function deleteBom(id) { const i = d.mockBomList.findIndex(r => r.id === id); if (i >= 0) d.mockBomList.splice(i, 1); return done() }

/* ========== 打印模板 ========== */
export function getPrintTemplateList() { return ok(d.mockPrintTemplateList) }

/* ========== 部门管理 ========== */
export function getDepartmentList() { return ok(d.mockDepartmentList) }
export function createDepartment(data) { d.mockDepartmentList.push({ ...data, id: Date.now() }); return done() }
export function updateDepartment(id, data) { const i = d.mockDepartmentList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockDepartmentList[i], data); return done() }
export function deleteDepartment(id) { const i = d.mockDepartmentList.findIndex(r => r.id === id); if (i >= 0) d.mockDepartmentList.splice(i, 1); return done() }

/* ========== 系统控制参数 ========== */
export function getSysParamList() { return ok(d.mockSysParamList) }
export function createSysParam(data) { d.mockSysParamList.push({ ...data, id: Date.now() }); return done() }
export function updateSysParam(id, data) { const i = d.mockSysParamList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockSysParamList[i], data); return done() }

/* ========== 库存管理 ========== */
export function getInventoryList(params) {
  let list = [...d.mockInventoryList]
  if (params?.materialNo) list = list.filter(r => r.materialNo.includes(params.materialNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  if (params?.warehouse) list = list.filter(r => r.warehouse === params.warehouse)
  return ok(list)
}

/* ---- 汇总库存：按料号汇总，不区分库位/批次 ---- */
export function getInventorySummaryList(params) {
  const map = new Map()
  d.mockInventoryList.forEach(inv => {
    const key = inv.materialNo
    if (!map.has(key)) {
      map.set(key, { materialNo: inv.materialNo, materialName: inv.materialName, category: inv.category, spec: inv.spec, unit: inv.unit, stock: 0, safeStock: 0, warehouseSet: new Set(), locationSet: new Set(), batchSet: new Set() })
    }
    const agg = map.get(key)
    agg.stock += inv.stock || 0
    agg.safeStock = Math.max(agg.safeStock, inv.safeStock || 0)
    agg.warehouseSet.add(inv.warehouse)
    agg.locationSet.add(inv.location)
    agg.batchSet.add(inv.batchNo)
  })
  let list = [...map.values()].map(a => ({
    materialNo: a.materialNo, materialName: a.materialName, category: a.category, spec: a.spec, unit: a.unit,
    stock: a.stock, safeStock: a.safeStock,
    warehouseCount: a.warehouseSet.size, locationCount: a.locationSet.size, batchCount: a.batchSet.size,
  }))
  if (params?.materialNo) list = list.filter(r => r.materialNo.includes(params.materialNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  return ok(list)
}
export function getInventoryLogList(params) {
  let list = [...d.mockInventoryLogList]
  if (params?.materialNo) list = list.filter(r => r.materialNo.includes(params.materialNo))
  if (params?.bizType) list = list.filter(r => r.bizType === params.bizType)
  if (params?.warehouse) list = list.filter(r => r.warehouse === params.warehouse)
  return ok(list)
}

/* ========== 库位管理 ========== */
export function getLocationList() { return ok(d.mockLocationList) }

/* ========== 生产领料单 ========== */
export function getIssueOrderList() { return ok(d.mockIssueOrderList) }
export function createIssueOrder(data) { d.mockIssueOrderList.push({ ...data, id: Date.now() }); return done() }
export function updateIssueOrder(id, data) { const i = d.mockIssueOrderList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockIssueOrderList[i], data); return done() }

/* ========== 完工入库单 ========== */
export function getReceiptOrderList() { return ok(d.mockReceiptOrderList) }
export function createReceiptOrder(data) { d.mockReceiptOrderList.push({ ...data, id: Date.now() }); return done() }

/* ========== 库存盘点 ========== */
export function getCheckOrderList() { return ok(d.mockCheckOrderList) }
export function createCheckOrder(data) { d.mockCheckOrderList.push({ ...data, id: Date.now() }); return done() }
export function updateCheckOrder(id, data) { const i = d.mockCheckOrderList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockCheckOrderList[i], data); return done() }

/* ========== 库存调拨 ========== */
export function getTransferOrderList() { return ok(d.mockTransferOrderList) }
export function createTransferOrder(data) { d.mockTransferOrderList.push({ ...data, id: Date.now() }); return done() }
export function updateTransferOrder(id, data) { const i = d.mockTransferOrderList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockTransferOrderList[i], data); return done() }
export function createLocation(data) { d.mockLocationList.push({ ...data, id: Date.now() }); return done() }
export function updateLocation(id, data) { const i = d.mockLocationList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockLocationList[i], data); return done() }
export function deleteLocation(id) { const i = d.mockLocationList.findIndex(r => r.id === id); if (i >= 0) d.mockLocationList.splice(i, 1); return done() }

/* ========== 采购入库单 ========== */
export function getPurchaseOrderList(params) {
  let list = [...d.mockPurchaseOrderList]
  if (params?.deliveryNo) list = list.filter(r => r.deliveryNo.includes(params.deliveryNo))
  if (params?.supplier) list = list.filter(r => r.supplier.includes(params.supplier))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createPurchaseOrder(data) { d.mockPurchaseOrderList.push({ ...data, id: Date.now() }); return done() }
export function updatePurchaseOrder(id, data) {
  const i = d.mockPurchaseOrderList.findIndex(r => r.id === id)
  if (i >= 0) Object.assign(d.mockPurchaseOrderList[i], data)
  return done()
}
export function confirmPurchaseOrder(id) {
  const order = d.mockPurchaseOrderList.find(r => r.id === id)
  if (!order) return done()
  order.status = '已入库'
  // 将采购物料入库
  ;(order.items || []).forEach(item => {
    if (item.actualQty > 0) {
      const invItem = d.mockInventoryList.find(i => i.materialNo === item.materialNo)
      const balance = invItem ? invItem.stock + item.actualQty : item.actualQty
      // 写入库存日志
      d.mockInventoryLogList.unshift({
        id: Date.now() + Math.random(),
        createTime: now(),
        docNo: order.docNo,
        bizType: '采购入库',
        materialNo: item.materialNo,
        materialName: item.materialName,
        warehouse: order.warehouse,
        qty: item.actualQty,
        balance,
        orderNo: '',
        operator: item.receiver || '系统',
      })
      // 更新库存
      if (invItem) {
        invItem.stock += item.actualQty
      } else {
        d.mockInventoryList.push({
          id: Date.now() + Math.random(),
          materialNo: item.materialNo,
          materialName: item.materialName,
          category: '原材料',
          spec: item.spec || '',
          warehouse: order.warehouse,
          location: 'L00001',
          batchNo: item.batchNo || order.docNo,
          stock: item.actualQty,
          safeStock: 0,
          unit: '件',
        })
      }
    }
  })
  return done()
}

/* ========== 业务报表 ========== */
export function getReportCompletionList(params) {
  // 从工单数据聚合
  let ppOrders = d.mockPreProcessWorkOrderList.map(r => ({
    orderNo: r.orderNo, materialName: r.materialName, planQty: r.qty,
    completedQty: r.completedQty, rate: r.qty ? Math.round(r.completedQty / r.qty * 1000) / 10 : 0,
    planDate: r.createTime?.substring(0, 10) || '', actualDate: r.status === '已完工' ? r.createTime?.substring(0, 10) || '' : '',
    type: '前工序', status: r.status,
  }))
  let asmOrders = d.mockAssemblyWorkOrderList.map(r => ({
    orderNo: r.orderNo, materialName: r.materialName, planQty: r.qty,
    completedQty: r.completedQty, rate: r.qty ? Math.round(r.completedQty / r.qty * 1000) / 10 : 0,
    planDate: r.createTime?.substring(0, 10) || '', actualDate: r.status === '已完工' ? r.createTime?.substring(0, 10) || '' : '',
    type: '总装', status: r.status,
  }))
  let list = [...ppOrders, ...asmOrders]
  if (params?.type) list = list.filter(r => r.type === params.type)
  return ok(list)
}
export function getReportQualityList(params) {
  let list = [...d.mockReportQualityList]
  if (params?.checkType) list = list.filter(r => r.checkType === params.checkType)
  if (params?.month) {
    const monthStr = typeof params.month === 'string' ? params.month : params.month?.format?.('YYYY-MM') || ''
    if (monthStr) list = list.filter(r => r.month === monthStr)
  }
  return ok(list)
}
export function getReportStockList(params) {
  let list = [...d.mockReportStockList]
  if (params?.warehouse) list = list.filter(r => r.warehouse === params.warehouse)
  return ok(list)
}

/* ========== ESOP ========== */
export function getEsopList(params) {
  let list = [...d.mockEsopList]
  if (params?.docNo) list = list.filter(r => r.docNo.includes(params.docNo))
  if (params?.process) list = list.filter(r => r.process.includes(params.process))
  if (params?.productNo) list = list.filter(r => r.productNo === params.productNo || r.productNo === '')
  if (params?.line) list = list.filter(r => r.line === params.line)
  if (params?.workstation) list = list.filter(r => r.workstation.includes(params.workstation))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function getEsopByProductAndLine(productNo, line) {
  // 按产品+产线匹配ESOP：优先匹配特定产品，其次匹配通用ESOP
  const lineWorkstations = d.mockAssemblyWorkstationList.filter(w => w.line === line).map(w => w.name)
  let list = d.mockEsopList.filter(r => r.status === '启用' && lineWorkstations.includes(r.workstation))
  // 特定产品的ESOP优先
  const productEsop = list.filter(r => r.productNo === productNo)
  const generalEsop = list.filter(r => r.productNo === '')
  // 合并：同工位下产品ESOP覆盖通用ESOP
  const merged = {}
  generalEsop.forEach(r => { merged[r.workstation] = r })
  productEsop.forEach(r => { merged[r.workstation] = r })
  return ok(Object.values(merged))
}
export function createEsop(data) { d.mockEsopList.push({ ...data, id: Date.now() }); return done() }
export function updateEsop(id, data) { const i = d.mockEsopList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEsopList[i], data); return done() }
export function deleteEsop(id) { const i = d.mockEsopList.findIndex(r => r.id === id); if (i >= 0) d.mockEsopList.splice(i, 1); return done() }

/* ========== 安灯 ========== */
export function getAndonList(params) {
  let list = [...d.mockAndonList]
  if (params?.callNo) list = list.filter(r => r.callNo.includes(params.callNo))
  if (params?.callType) list = list.filter(r => r.callType === params.callType)
  if (params?.line) list = list.filter(r => r.line === params.line)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createAndon(data) { d.mockAndonList.push({ ...data, id: Date.now() }); return done() }
export function resolveAndon(id, data) {
  const i = d.mockAndonList.findIndex(r => r.id === id)
  if (i >= 0) Object.assign(d.mockAndonList[i], { status: '已关闭', ...data })
  return done()
}

/* ========== 预警通知（动态生成）========== */
export function getAlertList(params) {
  // 从静态mock + 动态数据合并
  const dynamicAlerts = []
  // 库存预警：低于安全库存
  d.mockInventoryList.forEach(inv => {
    if (inv.stock < inv.safeStock) {
      dynamicAlerts.push({ id: 1000 + inv.id, type: '库存', level: inv.stock === 0 ? '紧急' : '一般', title: `${inv.materialName}库存不足`, content: `${inv.materialName}当前库存${inv.stock}，低于安全库存${inv.safeStock}`, createTime: now(), status: '未处理' })
    }
  })
  // 设备维修中预警
  d.mockEquipmentList.filter(e => e.status === '维修中').forEach(eq => {
    dynamicAlerts.push({ id: 2000 + eq.id, type: '设备', level: '紧急', title: `${eq.name}维修中`, content: `${eq.name}(${eq.code})当前状态：维修中`, createTime: now(), status: '未处理' })
  })
  // 安灯未关闭预警
  d.mockAndonList.filter(a => a.status !== '已关闭').forEach(a => {
    dynamicAlerts.push({ id: 3000 + a.id, type: '安灯', level: '一般', title: `${a.callNo}安灯未关闭`, content: `${a.location}: ${a.description}`, createTime: a.createTime, status: '未处理' })
  })
  // 模具待保养预警
  d.mockToolingList.filter(t => t.status === '待保养').forEach(t => {
    dynamicAlerts.push({ id: 4000 + t.id, type: '保养', level: '一般', title: `${t.name}需要保养`, content: `${t.name}(${t.code})已使用${t.usedCount}次，需要保养`, createTime: now(), status: '未处理' })
  })
  // 合并静态mock和动态数据
  let list = [...dynamicAlerts, ...d.mockAlertList]
  if (params?.type) list = list.filter(r => r.type === params.type)
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function handleAlert(id) {
  const r = d.mockAlertList.find(o => o.id === id)
  if (r) r.status = '已处理'
  return done()
}

/* ========== 关键件基础数据 ========== */
export function getKeyPartDefList(params) {
  let list = [...d.mockKeyPartDefList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.category) list = list.filter(r => r.category === params.category)
  return ok(list)
}
export function createKeyPartDef(data) { d.mockKeyPartDefList.push({ ...data, id: Date.now() }); return done() }
export function updateKeyPartDef(id, data) { const i = d.mockKeyPartDefList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockKeyPartDefList[i], data); return done() }
export function deleteKeyPartDef(id) { const i = d.mockKeyPartDefList.findIndex(r => r.id === id); if (i >= 0) d.mockKeyPartDefList.splice(i, 1); return done() }

/* ========== 产品关键件配置 ========== */
export function getProductKeyPartConfigList(params) {
  let list = [...d.mockProductKeyPartConfigList]
  if (params?.productNo) list = list.filter(r => r.productNo === params.productNo)
  return ok(list)
}
export function createProductKeyPartConfig(data) { d.mockProductKeyPartConfigList.push({ ...data, id: Date.now() }); return done() }
export function deleteProductKeyPartConfig(id) { const i = d.mockProductKeyPartConfigList.findIndex(r => r.id === id); if (i >= 0) d.mockProductKeyPartConfigList.splice(i, 1); return done() }

/* ========== 工装模具 ========== */
export function getToolingList(params) {
  let list = [...d.mockToolingList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createTooling(data) { d.mockToolingList.push({ ...data, id: Date.now() }); return done() }
export function updateTooling(id, data) { const i = d.mockToolingList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockToolingList[i], data); return done() }
export function deleteTooling(id) { const i = d.mockToolingList.findIndex(r => r.id === id); if (i >= 0) d.mockToolingList.splice(i, 1); return done() }

/* ========== 模具上机/下机记录 ========== */
export function getToolingRecordList() { return ok(d.mockToolingRecordList) }
export function createToolingRecord(data) { d.mockToolingRecordList.push({ ...data, id: Date.now(), createTime: now() }); return done() }

/* ========== 模具点检 ========== */
export function getToolingCheckList() { return ok(d.mockToolingCheckList) }
export function createToolingCheck(data) { d.mockToolingCheckList.push({ ...data, id: Date.now(), createTime: now() }); return done() }

/* ========== 模具维保计划 ========== */
export function getToolingMaintList() { return ok(d.mockToolingMaintList) }
export function createToolingMaint(data) { d.mockToolingMaintList.push({ ...data, id: Date.now() }); return done() }
export function completeToolingMaint(id) {
  const r = d.mockToolingMaintList.find(o => o.id === id)
  if (r) { r.status = '已保养'; r.remark = (r.remark || '') + ' ' + now() }
  return done()
}

/* ========== 员工档案 ========== */
export function getEmployeeList(params) {
  let list = [...d.mockEmployeeList]
  if (params?.empNo) list = list.filter(r => r.empNo.includes(params.empNo))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.team) list = list.filter(r => r.team.includes(params.team))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createEmployee(data) { d.mockEmployeeList.push({ ...data, id: Date.now() }); return done() }
export function updateEmployee(id, data) { const i = d.mockEmployeeList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEmployeeList[i], data); return done() }
export function deleteEmployee(id) { const i = d.mockEmployeeList.findIndex(r => r.id === id); if (i >= 0) d.mockEmployeeList.splice(i, 1); return done() }

/* ========== 库存库龄/呆滞分析 ========== */
export function getInventoryAgingList(params) {
  let list = [...d.mockInventoryAgingList]
  if (params?.materialNo) list = list.filter(r => r.materialNo.includes(params.materialNo))
  if (params?.materialName) list = list.filter(r => r.materialName.includes(params.materialName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
