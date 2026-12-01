import * as d from '../mock/data'

function ok(list) { return Promise.resolve({ records: list, total: list.length }) }
function done() { return Promise.resolve({}) }
function now() { return new Date().toISOString().replace('T', ' ').substring(0, 19) }

/* ========== 设备台账 ========== */
export function getEquipmentList(params) {
  let list = [...d.mockEquipmentList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createEquipment(data) { d.mockEquipmentList.push({ ...data, id: Date.now() }); return done() }
export function updateEquipment(id, data) { const i = d.mockEquipmentList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockEquipmentList[i], data); return done() }
export function deleteEquipment(id) { const i = d.mockEquipmentList.findIndex(r => r.id === id); if (i >= 0) d.mockEquipmentList.splice(i, 1); return done() }

/* ========== 设备点检 ========== */
// 归一化：兼容旧数据（无顶层 result/items）与新建记录（无 items），保证列表结论与详情一致
function normalizeCheckRecord(r) {
  const items = Array.isArray(r.items) && r.items.length
    ? r.items
    : (r.project ? [{ project: r.project, standard: r.standard || '', result: r.result || '正常', checker: r.checker || '', checkTime: r.checkTime || '' }] : [])
  const allPass = items.length > 0 && items.every(i => i.result === '正常')
  return { ...r, items, result: r.result || (items.length ? (allPass ? '正常' : '异常') : '') }
}

export function getEquipmentCheckList(params) {
  let list = [...d.mockEquipmentCheckList].map(normalizeCheckRecord)
  if (params?.equipCode) list = list.filter(r => r.equipCode.includes(params.equipCode))
  if (params?.equipName) list = list.filter(r => r.equipName.includes(params.equipName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  if (params?.result) list = list.filter(r => r.result === params.result)
  return ok(list)
}
export function createEquipmentCheck(data) {
  const items = (data.items || []).map(i => ({
    project: i.project || i.name || '',
    standard: i.standard || '',
    result: i.result || '正常',
    checker: data.checker || '',
    checkTime: data.checkTime || now(),
  }))
  const record = { ...data, items, id: Date.now(), checkNo: `DEC${String(Date.now()).slice(-8)}`, status: '已完成', checkTime: now() }
  d.mockEquipmentCheckList.push(record)
  // 如果点检异常，更新设备状态为维修中并自动生成维修工单
  if (data.result === '异常') {
    const equip = d.mockEquipmentList.find(e => e.code === data.equipCode)
    if (equip) equip.status = '维修中'
    d.mockEquipmentRepairList.unshift({
      id: Date.now() + Math.random(), repairNo: `WX${String(Date.now()).slice(-8)}`,
      equipCode: data.equipCode, equipName: data.equipName, faultDesc: data.remark || '点检异常自动生成维修工单',
      reportBy: '系统', reportTime: now(), priority: '一般', status: '待维修', repairBy: '', repairResult: '', finishTime: '',
    })
  }
  return done()
}

/* ========== 设备巡检 ========== */
export function getEquipmentPatrolList(params) {
  let list = [...d.mockEquipmentPatrolList]
  if (params?.equipCode) list = list.filter(r => r.equipCode.includes(params.equipCode))
  if (params?.equipName) list = list.filter(r => r.equipName.includes(params.equipName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  if (params?.result) list = list.filter(r => r.result === params.result)
  return ok(list)
}
export function createEquipmentPatrol(data) {
  const record = { ...data, id: Date.now(), patrolNo: `DEP${String(Date.now()).slice(-8)}`, status: '已完成', patrolTime: now() }
  d.mockEquipmentPatrolList.push(record)
  // 如果巡检异常，更新设备状态为维修中并自动生成维修工单
  if (data.result === '异常') {
    const equip = d.mockEquipmentList.find(e => e.code === data.equipCode)
    if (equip) equip.status = '维修中'
    d.mockEquipmentRepairList.unshift({
      id: Date.now() + Math.random(), repairNo: `WX${String(Date.now()).slice(-8)}`,
      equipCode: data.equipCode, equipName: data.equipName, faultDesc: data.remark || '巡检异常自动生成维修工单',
      reportBy: '系统', reportTime: now(), priority: '一般', status: '待维修', repairBy: '', repairResult: '', finishTime: '',
    })
  }
  return done()
}

/* ========== 设备保养 ========== */
export function getEquipmentMaintenanceList(params) {
  let list = [...d.mockEquipmentMaintenanceList]
  if (params?.equipCode) list = list.filter(r => r.equipCode.includes(params.equipCode))
  if (params?.equipName) list = list.filter(r => r.equipName.includes(params.equipName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createEquipmentMaintenance(data) {
  const record = { ...data, id: Date.now(), maintenanceNo: `BY${String(Date.now()).slice(-8)}`, status: '待保养' }
  d.mockEquipmentMaintenanceList.push(record)
  return done()
}
export function completeEquipmentMaintenance(id) {
  const r = d.mockEquipmentMaintenanceList.find(o => o.id === id)
  if (r) {
    r.status = '已保养'
    r.maintenanceTime = now()
    r.maintainer = '设备员'
  }
  return done()
}

/* ========== 备件管理 ========== */
export function getSparePartsList(params) {
  let list = [...d.mockSparePartsList]
  if (params?.code) list = list.filter(r => r.code.includes(params.code))
  if (params?.name) list = list.filter(r => r.name.includes(params.name))
  return ok(list)
}
export function createSparePart(data) { d.mockSparePartsList.push({ ...data, id: Date.now() }); return done() }
export function updateSparePart(id, data) { const i = d.mockSparePartsList.findIndex(r => r.id === id); if (i >= 0) Object.assign(d.mockSparePartsList[i], data); return done() }
export function deleteSparePart(id) { const i = d.mockSparePartsList.findIndex(r => r.id === id); if (i >= 0) d.mockSparePartsList.splice(i, 1); return done() }

/* ========== 设备维修工单 ========== */
export function getEquipmentRepairList(params) {
  let list = [...d.mockEquipmentRepairList]
  if (params?.equipCode) list = list.filter(r => r.equipCode.includes(params.equipCode))
  if (params?.equipName) list = list.filter(r => r.equipName.includes(params.equipName))
  if (params?.status) list = list.filter(r => r.status === params.status)
  return ok(list)
}
export function createEquipmentRepair(data) {
  const record = { ...data, id: Date.now(), repairNo: `WX${String(Date.now()).slice(-8)}`, status: '待维修', reportTime: now() }
  d.mockEquipmentRepairList.unshift(record)
  const equip = d.mockEquipmentList.find(e => e.code === data.equipCode)
  if (equip) equip.status = '维修中'
  return done()
}
export function startEquipmentRepair(id) {
  const r = d.mockEquipmentRepairList.find(o => o.id === id)
  if (r) { r.status = '维修中'; r.repairBy = r.repairBy || '维修员' }
  return done()
}
export function completeEquipmentRepair(id, data) {
  const r = d.mockEquipmentRepairList.find(o => o.id === id)
  if (r) {
    r.status = '已完成'
    r.repairBy = data?.repairBy || r.repairBy || '维修员'
    r.repairResult = data?.repairResult || ''
    r.finishTime = now()
    // 维修完成后设备恢复运行
    const equip = d.mockEquipmentList.find(e => e.code === r.equipCode)
    if (equip && equip.status === '维修中') equip.status = '运行中'
  }
  return done()
}
