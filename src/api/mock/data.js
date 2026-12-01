/* ================================================================
   MES 生产管理系统 — 演示数据
   业务背景：热泵热水器制造（钣金加工 + 整机总装）
   ================================================================ */

/* ==================== 生产管理 ==================== */

/* ---- 前工序计划 ---- */
export const mockPreProcessPlanList = [
  { id: 1, planNo: 'RSMO25110001', materialNo: '330000168', materialName: '内框左盖组件', model: 'DS80A2.0102', spec: 'DS80A2.0102 18×946C', planQty: 1676, remainQty: 0, workshop: '钣金车间', status: '已完成', creator: '张三', createTime: '2025-11-01 08:30:00' },
  { id: 2, planNo: 'RSMO25110002', materialNo: '330000025', materialName: '外壳筒身', model: 'DS60X2Pro-2A', spec: 'PL20257K 磁片仓', planQty: 1495, remainQty: 965, workshop: '钣金车间', status: '执行中', creator: '李四', createTime: '2025-11-01 09:00:00' },
  { id: 3, planNo: 'RSMO25110003', materialNo: '302202135', materialName: '内胆组件', model: 'DS60A2-01', spec: '已搪瓷 1.8×412×1280', planQty: 800, remainQty: 300, workshop: '钣金车间', status: '执行中', creator: '张三', createTime: '2025-11-02 08:00:00' },
  { id: 4, planNo: 'RSMO25110004', materialNo: '302303014000013', materialName: '组合端盖', model: 'DS80A2-20B', spec: '白色PP磨砂面', planQty: 2017, remainQty: 0, workshop: '钣金车间', status: '已完成', creator: '王五', createTime: '2025-11-02 09:30:00' },
  { id: 5, planNo: 'RSMO25110005', materialNo: '330000024', materialName: '外壳筒身(60L)', model: 'DS60X3-2A', spec: 'HC23426 哑光白', planQty: 774, remainQty: 774, workshop: '钣金车间', status: '计划中', creator: '王五', createTime: '2025-11-01 10:00:00' },
  { id: 6, planNo: 'RSMO25110006', materialNo: '330000168', materialName: '内框左盖组件', model: 'DS80A2.0102', spec: 'DS80A2.0102 18×946C', planQty: 1200, remainQty: 1200, workshop: '钣金车间', status: '计划中', creator: '张三', createTime: '2025-11-03 08:00:00' },
  { id: 7, planNo: 'RSMO25110007', materialNo: '302202136', materialName: '内胆组件(460)', model: 'DS80A2-01', spec: '已搪瓷 1.8×460×1300', planQty: 600, remainQty: 600, workshop: '钣金车间', status: '计划中', creator: '李四', createTime: '2025-11-03 10:00:00' },
  { id: 8, planNo: 'RSMO25110008', materialNo: '330000169', materialName: '内框右盖组件', model: 'DS80A2.0103', spec: 'DS80A2.0103 18×946C', planQty: 900, remainQty: 200, workshop: '钣金车间', status: '执行中', creator: '王五', createTime: '2025-11-04 08:30:00' },
  { id: 9, planNo: 'RSMO25110009', materialNo: '302303014000014', materialName: '组合端盖(黑色)', model: 'DS80A2-20C', spec: '黑色PP磨砂面', planQty: 1500, remainQty: 1500, workshop: '钣金车间', status: '计划中', creator: '张三', createTime: '2025-11-05 09:00:00' },
  { id: 10, planNo: 'RSMO25110010', materialNo: '330000026', materialName: '外壳筒身(80L)', model: 'DS80X1-1A', spec: 'HC23426 哑光白 80L', planQty: 500, remainQty: 0, workshop: '钣金车间', status: '已完成', creator: '李四', createTime: '2025-11-05 10:30:00' },
]

/* ---- 前工序工单 ---- */
export const mockPreProcessWorkOrderList = [
  { id: 1, orderNo: 'WO2025110001', planNo: 'RSMO25110001', materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102 18×946C', qty: 176, completedQty: 176, workshop: '钣金车间', section: '冲压工段', team: '冲压一班', orderType: '标准生产', status: '已完工', createTime: '2025-11-01 10:00:00' },
  { id: 2, orderNo: 'WO2025110002', planNo: 'RSMO25110002', materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', qty: 500, completedQty: 320, workshop: '钣金车间', section: '喷涂工段', team: '喷涂一班', orderType: '标准生产', status: '生产中', createTime: '2025-11-01 10:30:00' },
  { id: 3, orderNo: 'WO2025110003', planNo: 'RSMO25110002', materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', qty: 100, completedQty: 0, workshop: '钣金车间', section: '喷涂工段', team: '喷涂二班', orderType: '返工生产', status: '待派工', createTime: '2025-11-01 11:00:00' },
  { id: 4, orderNo: 'WO2025110004', planNo: 'RSMO25110003', materialNo: '302202135', materialName: '内胆组件', spec: '已搪瓷 1.8×412×1280', qty: 800, completedQty: 500, workshop: '钣金车间', section: '冲压工段', team: '冲压二班', orderType: '标准生产', status: '生产中', createTime: '2025-11-02 08:30:00' },
  { id: 5, orderNo: 'WO2025110005', planNo: 'RSMO25110004', materialNo: '302303014000013', materialName: '组合端盖', spec: '白色PP磨砂面', qty: 2017, completedQty: 2017, workshop: '钣金车间', section: '折弯工段', team: '折弯一班', orderType: '标准生产', status: '已完工', createTime: '2025-11-02 10:00:00' },
  { id: 6, orderNo: 'WO2025110006', planNo: 'RSMO25110006', materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102 18×946C', qty: 300, completedQty: 150, workshop: '钣金车间', section: '冲压工段', team: '冲压一班', orderType: '标准生产', status: '生产中', createTime: '2025-11-03 08:00:00' },
  { id: 7, orderNo: 'WO2025110007', planNo: 'RSMO25110002', materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', qty: 2000, completedQty: 0, workshop: '钣金车间', section: '喷涂工段', team: '喷涂一班', orderType: '标准生产', status: '待派工', createTime: '2025-11-03 09:00:00' },
  { id: 8, orderNo: 'WO2025110008', planNo: 'RSMO25110007', materialNo: '302202136', materialName: '内胆组件(460)', spec: '已搪瓷 1.8×460×1300', qty: 600, completedQty: 600, workshop: '钣金车间', section: '搪瓷工段', team: '搪瓷一班', orderType: '返工生产', status: '已完工', createTime: '2025-11-04 08:30:00' },
  { id: 9, orderNo: 'WO2025110009', planNo: 'RSMO25110008', materialNo: '330000169', materialName: '内框右盖组件', spec: 'DS80A2.0103 18×946C', qty: 400, completedQty: 200, workshop: '钣金车间', section: '冲压工段', team: '冲压二班', orderType: '标准生产', status: '生产中', createTime: '2025-11-04 10:00:00' },
  { id: 10, orderNo: 'WO2025110010', planNo: 'RSMO25110009', materialNo: '302303014000014', materialName: '组合端盖(黑色)', spec: '黑色PP磨砂面', qty: 500, completedQty: 0, workshop: '钣金车间', section: '折弯工段', team: '折弯一班', orderType: '标准生产', status: '待派工', createTime: '2025-11-05 08:00:00' },
]

/* ---- 前工序车间 ---- */
export const mockPreProcessWorkshopList = [
  { id: 1, code: 'PPWS001', name: '钣金车间', type: '生产车间', manager: '王建国', phone: '13800001001', status: '启用', remark: '负责钣金零件加工' },
]

/* ---- 前工序工段 ---- */
export const mockPreProcessSectionList = [
  { id: 1, code: 'PPSEC001', name: '开料工段', workshop: '钣金车间', manager: '刘强', status: '启用', remark: '' },
  { id: 2, code: 'PPSEC002', name: '冲压工段', workshop: '钣金车间', manager: '陈明', status: '启用', remark: '' },
  { id: 3, code: 'PPSEC003', name: '折弯工段', workshop: '钣金车间', manager: '赵磊', status: '启用', remark: '' },
  { id: 4, code: 'PPSEC004', name: '焊接工段', workshop: '钣金车间', manager: '孙伟', status: '启用', remark: '' },
  { id: 5, code: 'PPSEC005', name: '喷涂工段', workshop: '钣金车间', manager: '周杰', status: '启用', remark: '' },
  { id: 6, code: 'PPSEC006', name: '搪瓷工段', workshop: '钣金车间', manager: '吴刚', status: '启用', remark: '' },
  { id: 7, code: 'PPSEC007', name: '酸洗磷化工段', workshop: '钣金车间', manager: '郑涛', status: '启用', remark: '' },
]

/* ---- 前工序班组 ---- */
export const mockPreProcessTeamList = [
  { id: 1, code: 'PPT001', name: '开料一班', section: '开料工段', leader: '张伟', memberCount: 8, status: '启用', remark: '' },
  { id: 2, code: 'PPT002', name: '冲压一班', section: '冲压工段', leader: '李强', memberCount: 12, status: '启用', remark: '' },
  { id: 3, code: 'PPT003', name: '冲压二班', section: '冲压工段', leader: '王磊', memberCount: 10, status: '启用', remark: '' },
  { id: 4, code: 'PPT004', name: '折弯一班', section: '折弯工段', leader: '赵磊', memberCount: 6, status: '启用', remark: '' },
  { id: 5, code: 'PPT005', name: '焊接一班', section: '焊接工段', leader: '孙伟', memberCount: 8, status: '启用', remark: '' },
  { id: 6, code: 'PPT006', name: '焊接二班', section: '焊接工段', leader: '周涛', memberCount: 8, status: '启用', remark: '' },
  { id: 7, code: 'PPT007', name: '喷涂一班', section: '喷涂工段', leader: '周杰', memberCount: 10, status: '启用', remark: '' },
  { id: 8, code: 'PPT008', name: '喷涂二班', section: '喷涂工段', leader: '吴刚', memberCount: 10, status: '启用', remark: '' },
  { id: 9, code: 'PPT009', name: '搪瓷一班', section: '搪瓷工段', leader: '郑涛', memberCount: 6, status: '启用', remark: '' },
  { id: 10, code: 'PPT010', name: '酸洗一班', section: '酸洗磷化工段', leader: '钱江', memberCount: 5, status: '启用', remark: '' },
]

/* ---- 前工序产线 ---- */
export const mockPreProcessLineList = [
  { id: 1, code: 'PPL001', name: '开料线1', workshop: '钣金车间', section: '开料工段', status: '启用', remark: '' },
  { id: 2, code: 'PPL002', name: '冲压线1', workshop: '钣金车间', section: '冲压工段', status: '启用', remark: '' },
  { id: 3, code: 'PPL003', name: '冲压线2', workshop: '钣金车间', section: '冲压工段', status: '启用', remark: '' },
  { id: 4, code: 'PPL004', name: '折弯线1', workshop: '钣金车间', section: '折弯工段', status: '启用', remark: '' },
  { id: 5, code: 'PPL005', name: '焊接线1', workshop: '钣金车间', section: '焊接工段', status: '启用', remark: '' },
  { id: 6, code: 'PPL006', name: '焊接线2', workshop: '钣金车间', section: '焊接工段', status: '启用', remark: '' },
  { id: 7, code: 'PPL007', name: '喷涂线1', workshop: '钣金车间', section: '喷涂工段', status: '启用', remark: '' },
  { id: 8, code: 'PPL008', name: '喷涂线2', workshop: '钣金车间', section: '喷涂工段', status: '启用', remark: '' },
  { id: 9, code: 'PPL009', name: '搪瓷线1', workshop: '钣金车间', section: '搪瓷工段', status: '启用', remark: '' },
  { id: 10, code: 'PPL010', name: '酸洗线1', workshop: '钣金车间', section: '酸洗磷化工段', status: '启用', remark: '' },
]

/* ---- 前工序工站 ---- */
export const mockPreProcessWorkstationList = [
  { id: 1, code: 'PPWS001', name: '开料工位1', line: '开料线1', section: '开料工段', status: '启用', remark: '' },
  { id: 2, code: 'PPWS002', name: '冲压工位1', line: '冲压线1', section: '冲压工段', status: '启用', remark: '' },
  { id: 3, code: 'PPWS003', name: '冲压工位2', line: '冲压线1', section: '冲压工段', status: '启用', remark: '' },
  { id: 4, code: 'PPWS004', name: '冲压工位3', line: '冲压线2', section: '冲压工段', status: '启用', remark: '' },
  { id: 5, code: 'PPWS005', name: '折弯工位1', line: '折弯线1', section: '折弯工段', status: '启用', remark: '' },
  { id: 6, code: 'PPWS006', name: '焊接工位1', line: '焊接线1', section: '焊接工段', status: '启用', remark: '' },
  { id: 7, code: 'PPWS007', name: '焊接工位2', line: '焊接线2', section: '焊接工段', status: '启用', remark: '' },
  { id: 8, code: 'PPWS008', name: '喷涂工位1', line: '喷涂线1', section: '喷涂工段', status: '启用', remark: '' },
  { id: 9, code: 'PPWS009', name: '喷涂工位2', line: '喷涂线2', section: '喷涂工段', status: '启用', remark: '' },
  { id: 10, code: 'PPWS010', name: '搪瓷工位1', line: '搪瓷线1', section: '搪瓷工段', status: '启用', remark: '' },
]

/* ---- 前工序条码 ---- */
export const mockPreProcessBarcodeList = [
  { id: 1, barcode: 'PP202511010001', workOrder: 'WO2025110001', materialNo: '330000168', materialName: '内框左盖组件', createTime: '2025-11-01 10:00:00', printTime: '2025-11-01 10:05:00', onlineFlag: true, offlineFlag: true },
  { id: 2, barcode: 'PP202511010002', workOrder: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', createTime: '2025-11-01 10:30:00', printTime: '2025-11-01 10:35:00', onlineFlag: true, offlineFlag: false },
  { id: 3, barcode: 'PP202511020001', workOrder: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', createTime: '2025-11-02 08:30:00', printTime: '2025-11-02 08:35:00', onlineFlag: true, offlineFlag: false },
  { id: 4, barcode: 'PP202511020002', workOrder: 'WO2025110005', materialNo: '302303014000013', materialName: '组合端盖', createTime: '2025-11-02 10:00:00', printTime: '2025-11-02 10:05:00', onlineFlag: true, offlineFlag: true },
  { id: 5, barcode: 'PP202511030001', workOrder: 'WO2025110006', materialNo: '330000168', materialName: '内框左盖组件', createTime: '2025-11-03 08:00:00', printTime: '2025-11-03 08:05:00', onlineFlag: true, offlineFlag: false },
  { id: 6, barcode: 'PP202511040001', workOrder: 'WO2025110009', materialNo: '330000169', materialName: '内框右盖组件', createTime: '2025-11-04 10:00:00', printTime: '2025-11-04 10:05:00', onlineFlag: true, offlineFlag: false },
  { id: 7, barcode: 'PP202511050001', workOrder: 'WO2025110011', materialNo: '330000026', materialName: '外壳筒身(80L)', createTime: '2025-11-05 10:00:00', printTime: '2025-11-05 10:05:00', onlineFlag: true, offlineFlag: true },
  { id: 8, barcode: 'PP202511010003', workOrder: 'WO2025110001', materialNo: '330000168', materialName: '内框左盖组件', createTime: '2025-11-01 10:00:00', printTime: '2025-11-01 10:05:00', onlineFlag: true, offlineFlag: true },
  { id: 9, barcode: 'PP202511020003', workOrder: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', createTime: '2025-11-02 08:30:00', printTime: '2025-11-02 08:35:00', onlineFlag: true, offlineFlag: false },
  { id: 10, barcode: 'PP202511050002', workOrder: 'WO2025110011', materialNo: '330000026', materialName: '外壳筒身(80L)', createTime: '2025-11-05 10:00:00', printTime: '2025-11-05 10:05:00', onlineFlag: true, offlineFlag: true },
]

/* ---- 前工序过站记录 ---- */
export const mockPreProcessRecordList = [
  { id: 1, orderNo: 'WO2025110001', materialNo: '330000168', materialName: '内框左盖组件', section: '冲压工段', workshop: '钣金车间', operator: '张三', qty: 176, batchNo: 'WO2025110001-001', createTime: '2025-11-01 14:00:00' },
  { id: 2, orderNo: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', section: '喷涂工段', workshop: '钣金车间', operator: '李四', qty: 100, batchNo: 'WO2025110002-001', createTime: '2025-11-01 15:00:00' },
  { id: 3, orderNo: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', section: '冲压工段', workshop: '钣金车间', operator: '王五', qty: 200, batchNo: 'WO2025110004-001', createTime: '2025-11-02 14:00:00' },
  { id: 4, orderNo: 'WO2025110005', materialNo: '302303014000013', materialName: '组合端盖', section: '折弯工段', workshop: '钣金车间', operator: '赵磊', qty: 2017, batchNo: 'WO2025110005-001', createTime: '2025-11-02 16:00:00' },
  { id: 5, orderNo: 'WO2025110006', materialNo: '330000168', materialName: '内框左盖组件', section: '冲压工段', workshop: '钣金车间', operator: '张三', qty: 150, batchNo: 'WO2025110006-001', createTime: '2025-11-03 14:00:00' },
  { id: 6, orderNo: 'WO2025110008', materialNo: '302202136', materialName: '内胆组件(460)', section: '搪瓷工段', workshop: '钣金车间', operator: '吴刚', qty: 600, batchNo: 'WO2025110008-001', createTime: '2025-11-04 16:00:00' },
  { id: 7, orderNo: 'WO2025110009', materialNo: '330000169', materialName: '内框右盖组件', section: '冲压工段', workshop: '钣金车间', operator: '张三', qty: 200, batchNo: 'WO2025110009-001', createTime: '2025-11-04 15:00:00' },
  { id: 8, orderNo: 'WO2025110010', materialNo: '302303014000014', materialName: '组合端盖(黑色)', section: '折弯工段', workshop: '钣金车间', operator: '赵磊', qty: 500, batchNo: 'WO2025110010-001', createTime: '2025-11-05 16:00:00' },
  { id: 9, orderNo: 'WO2025110011', materialNo: '330000026', materialName: '外壳筒身(80L)', section: '喷涂工段', workshop: '钣金车间', operator: '周杰', qty: 500, batchNo: 'WO2025110011-001', createTime: '2025-11-05 16:00:00' },
  { id: 10, orderNo: 'WO2025110012', materialNo: '330000024', materialName: '外壳筒身(60L)', section: '喷涂工段', workshop: '钣金车间', operator: '周杰', qty: 200, batchNo: 'WO2025110012-001', createTime: '2025-11-06 16:00:00' },
]

/* ==================== 总装管理 ==================== */

/* ---- 总装计划 ---- */
export const mockAssemblyPlanList = [
  { id: 1, planNo: 'ASMO2606001', materialNo: '0032001005000005', materialName: '热泵热水机(KR16/250DN5W-D8)', spec: 'KR16/250DN5W-D8', planQty: 50, remainQty: 0, workshop: '总装车间', status: '已完成', createTime: '2026-06-01 08:00:00' },
  { id: 2, planNo: 'ASMO2606002', materialNo: '0032004004000004', materialName: '热泵户式采暖(R290 8KW)', spec: 'R290 制热量8KW', planQty: 100, remainQty: 0, workshop: '总装车间', status: '计划中', createTime: '2026-06-01 08:30:00' },
  { id: 3, planNo: 'ASMO2606003', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP(T17)海外', spec: 'KR10/100DN5W-M4E', planQty: 40, remainQty: 0, workshop: '总装车间', status: '已完成', createTime: '2026-06-01 09:00:00' },
  { id: 4, planNo: 'ASMO2606004', materialNo: '0032005006000006', materialName: '热泵热水机(KR20/300DN5W-D8)', spec: 'KR20/300DN5W-D8', planQty: 30, remainQty: 0, workshop: '总装车间', status: '计划中', createTime: '2026-06-02 08:00:00' },
  { id: 5, planNo: 'ASMO2606005', materialNo: '0032001005000007', materialName: '热泵热水机(KR16/200DN5W-D6)', spec: 'KR16/200DN5W-D6', planQty: 80, remainQty: 80, workshop: '总装车间', status: '计划中', createTime: '2026-06-02 08:30:00' },
  { id: 6, planNo: 'ASMO2606006', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP(T17)', spec: 'KR15/150DN5W-M4E', planQty: 60, remainQty: 0, workshop: '总装车间', status: '执行中', createTime: '2026-06-03 08:00:00' },
  { id: 7, planNo: 'ASMO2606007', materialNo: '0032004004000005', materialName: '热泵户式采暖(R290 12KW)', spec: 'R290 制热量12KW', planQty: 75, remainQty: 0, workshop: '总装车间', status: '已完成', createTime: '2026-06-03 09:00:00' },
  { id: 8, planNo: 'ASMO2606008', materialNo: '0032005006000007', materialName: '热泵热水机(KR25/400DN5W-D10)', spec: 'KR25/400DN5W-D10', planQty: 20, remainQty: 20, workshop: '总装车间', status: '计划中', createTime: '2026-06-04 08:00:00' },
  { id: 9, planNo: 'ASMO2606009', materialNo: '124210030X03', materialName: 'KR20/200DN5W-M4FP(T17)', spec: 'KR20/200DN5W-M4E', planQty: 45, remainQty: 0, workshop: '总装车间', status: '执行中', createTime: '2026-06-04 09:30:00' },
  { id: 10, planNo: 'ASMO2606010', materialNo: '0032001005000008', materialName: '热泵热水机(KR12/150DN5W-D6)', spec: 'KR12/150DN5W-D6', planQty: 120, remainQty: 120, workshop: '总装车间', status: '计划中', createTime: '2026-06-05 08:00:00' },
]

/* ---- 总装工单 ---- */
export const mockAssemblyWorkOrderList = [
  { id: 1, orderNo: 'ASWO202606001', planNo: 'ASMO2606001', materialNo: '0032001005000005', materialName: '热泵热水机(KR16/250DN5W-D8)', spec: 'KR16/250DN5W-D8', qty: 50, completedQty: 25, workshop: '总装车间', line: '总装01线', orderType: '标准生产', status: '生产中', createTime: '2026-06-01 09:00:00' },
  { id: 2, orderNo: 'ASWO202606002', planNo: 'ASMO2606003', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP(T17)海外', spec: 'KR10/100DN5W-M4E', qty: 40, completedQty: 40, workshop: '总装车间', line: '总装02线', orderType: '标准生产', status: '已完工', createTime: '2026-06-01 09:30:00' },
  { id: 3, orderNo: 'ASWO202606003', planNo: 'ASMO2606006', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP(T17)', spec: 'KR15/150DN5W-M4E', qty: 60, completedQty: 30, workshop: '总装车间', line: '总装01线', orderType: '返工生产', status: '生产中', createTime: '2026-06-03 09:00:00' },
  { id: 4, orderNo: 'ASWO202606004', planNo: 'ASMO2606007', materialNo: '0032004004000005', materialName: '热泵户式采暖(R290 12KW)', spec: 'R290 制热量12KW', qty: 75, completedQty: 75, workshop: '总装车间', line: '总装02线', orderType: '标准生产', status: '已完工', createTime: '2026-06-03 10:00:00' },
  { id: 5, orderNo: 'ASWO202606005', planNo: 'ASMO2606009', materialNo: '124210030X03', materialName: 'KR20/200DN5W-M4FP(T17)', spec: 'KR20/200DN5W-M4E', qty: 45, completedQty: 20, workshop: '总装车间', line: '总装01线', orderType: '标准生产', status: '生产中', createTime: '2026-06-04 10:00:00' },
  { id: 6, orderNo: 'ASWO202606006', planNo: 'ASMO2606007', materialNo: '0032004004000006', materialName: '热泵户式采暖(R290 16KW)', spec: 'R290 制热量16KW', qty: 55, completedQty: 55, workshop: '总装车间', line: '总装02线', orderType: '标准生产', status: '已完工', createTime: '2026-06-05 10:00:00' },
  { id: 7, orderNo: 'ASWO202606007', planNo: 'ASMO2606002', materialNo: '0032004004000004', materialName: '热泵户式采暖(R290 8KW)', spec: 'R290 制热量8KW', qty: 100, completedQty: 0, workshop: '总装车间', line: '总装01线', orderType: '标准生产', status: '待派工', createTime: '2026-06-01 10:00:00' },
  { id: 8, orderNo: 'ASWO202606008', planNo: 'ASMO2606004', materialNo: '0032005006000006', materialName: '热泵热水机(KR20/300DN5W-D8)', spec: 'KR20/300DN5W-D8', qty: 30, completedQty: 0, workshop: '总装车间', line: '总装02线', orderType: '返工生产', status: '待派工', createTime: '2026-06-02 09:00:00' },
  { id: 9, orderNo: 'ASWO202606009', planNo: 'ASMO2606005', materialNo: '0032001005000007', materialName: '热泵热水机(KR16/200DN5W-D6)', spec: 'KR16/200DN5W-D6', qty: 80, completedQty: 0, workshop: '总装车间', line: '总装01线', orderType: '标准生产', status: '待派工', createTime: '2026-06-02 09:30:00' },
  { id: 10, orderNo: 'ASWO202606010', planNo: 'ASMO2606008', materialNo: '0032005006000007', materialName: '热泵热水机(KR25/400DN5W-D10)', spec: 'KR25/400DN5W-D10', qty: 20, completedQty: 0, workshop: '总装车间', line: '总装02线', orderType: '标准生产', status: '待派工', createTime: '2026-06-04 09:00:00' },
]

/* ---- 总装过站记录 ---- */
export const mockAssemblyRecordList = [
  { id: 1, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '上线扫码工位', process: '上线扫码', operator: '张建国', status: '已过站', passTime: '2026-06-01 09:00:00', remark: '' },
  { id: 2, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '关键件绑定工位', process: '关键件绑定', operator: '张建国', status: '已过站', passTime: '2026-06-01 09:15:00', remark: '' },
  { id: 3, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '部件组装工位1', process: '部件组装', operator: '李建国', status: '已过站', passTime: '2026-06-01 09:30:00', remark: '' },
  { id: 4, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '电气接线工位', process: '电气接线', operator: '王建国', status: '已过站', passTime: '2026-06-01 10:00:00', remark: '' },
  { id: 5, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '冷媒充注工位', process: '冷媒充注', operator: '赵建国', status: '已过站', passTime: '2026-06-01 10:30:00', remark: '' },
  { id: 6, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '测试工位', process: '整机测试', operator: '孙伟', status: '已过站', passTime: '2026-06-01 11:00:00', remark: '' },
  { id: 7, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', workstation: '下线扫码工位', process: '下线扫码', operator: '周杰', status: '已过站', passTime: '2026-06-01 11:30:00', remark: '' },
  { id: 8, barcode: 'AS202606010003', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', workstation: '上线扫码工位', process: '上线扫码', operator: '王建国', status: '已过站', passTime: '2026-06-01 09:30:00', remark: '' },
  { id: 9, barcode: 'AS202606010003', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', workstation: '关键件绑定工位', process: '关键件绑定', operator: '赵建国', status: '已过站', passTime: '2026-06-01 09:45:00', remark: '' },
  { id: 10, barcode: 'AS202606010003', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', workstation: '下线扫码工位', process: '下线扫码', operator: '赵建国', status: '已过站', passTime: '2026-06-01 12:00:00', remark: '' },
]

/* ---- 批次报工记录 ---- */
export const mockBatchReportList = [
  { id: 1, batchNo: 'WO2025110001-001', orderNo: 'WO2025110001', materialNo: '330000168', materialName: '内框左盖组件', qty: 176, printer: 'printer-01', operator: '张三', workshop: '钣金车间', section: '冲压工段', team: '冲压一班', createTime: '2025-11-01 14:00:00' },
  { id: 2, batchNo: 'WO2025110002-001', orderNo: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', qty: 100, printer: 'printer-01', operator: '李四', workshop: '钣金车间', section: '喷涂工段', team: '喷涂一班', createTime: '2025-11-01 15:00:00' },
  { id: 3, batchNo: 'WO2025110002-002', orderNo: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', qty: 120, printer: 'printer-02', operator: '李四', workshop: '钣金车间', section: '喷涂工段', team: '喷涂一班', createTime: '2025-11-01 16:00:00' },
  { id: 4, batchNo: 'WO2025110002-003', orderNo: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', qty: 100, printer: 'printer-01', operator: '王五', workshop: '钣金车间', section: '喷涂工段', team: '喷涂一班', createTime: '2025-11-02 08:30:00' },
  { id: 5, batchNo: 'WO2025110004-001', orderNo: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', qty: 200, printer: 'printer-01', operator: '张三', workshop: '钣金车间', section: '冲压工段', team: '冲压二班', createTime: '2025-11-02 14:00:00' },
  { id: 6, batchNo: 'WO2025110004-002', orderNo: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', qty: 300, printer: 'printer-02', operator: '张三', workshop: '钣金车间', section: '冲压工段', team: '冲压二班', createTime: '2025-11-03 09:00:00' },
  { id: 7, batchNo: 'WO2025110006-001', orderNo: 'WO2025110006', materialNo: '330000168', materialName: '内框左盖组件', qty: 150, printer: 'printer-01', operator: '赵六', workshop: '钣金车间', section: '冲压工段', team: '冲压一班', createTime: '2025-11-03 14:00:00' },
  { id: 8, batchNo: 'WO2025110009-001', orderNo: 'WO2025110009', materialNo: '330000169', materialName: '内框右盖组件', qty: 200, printer: 'printer-01', operator: '孙七', workshop: '钣金车间', section: '冲压工段', team: '冲压二班', createTime: '2025-11-04 15:00:00' },
]

/* ---- 总装条码 ---- */
export const mockAssemblyBarcodeList = [
  { id: 1, barcode: 'AS202606010001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机(KR16/250DN5W-D8)', createTime: '2026-06-01 09:00:00', printTime: '2026-06-01 09:05:00', onlineFlag: true, offlineFlag: true },
  { id: 2, barcode: 'AS202606010002', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机(KR16/250DN5W-D8)', createTime: '2026-06-01 09:00:00', printTime: '2026-06-01 09:05:00', onlineFlag: true, offlineFlag: false },
  { id: 3, barcode: 'AS202606010003', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', createTime: '2026-06-01 09:30:00', printTime: '2026-06-01 09:35:00', onlineFlag: true, offlineFlag: true },
  { id: 4, barcode: 'AS202606030001', workOrder: 'ASWO202606003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', createTime: '2026-06-03 09:00:00', printTime: '', onlineFlag: false, offlineFlag: false },
  { id: 5, barcode: 'AS202606030002', workOrder: 'ASWO202606003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', createTime: '2026-06-03 09:00:00', printTime: '', onlineFlag: false, offlineFlag: false },
]

/* ---- 总装车间 ---- */
export const mockAssemblyWorkshopList = [
  { id: 1, code: 'ASWS001', name: '总装车间', type: '生产车间', manager: '刘建国', phone: '13800002001', status: '启用', remark: '负责整机装配' },
]

/* ---- 总装产线 ---- */
export const mockAssemblyLineList = [
  { id: 1, code: 'ASL001', name: '总装01线', workshop: '总装车间', type: '装配线', manager: '张建国', status: '启用', remark: '' },
  { id: 2, code: 'ASL002', name: '总装02线', workshop: '总装车间', type: '装配线', manager: '王建国', status: '启用', remark: '' },
  { id: 3, code: 'ASL003', name: '整机测试线', workshop: '总装车间', type: '测试线', manager: '孙伟', status: '启用', remark: '' },
  { id: 4, code: 'ASL004', name: '包装线', workshop: '总装车间', type: '包装线', manager: '周杰', status: '启用', remark: '' },
  { id: 5, code: 'ASL005', name: '冷媒充注线', workshop: '总装车间', type: '充注线', manager: '吴刚', status: '启用', remark: '' },
  { id: 6, code: 'ASL006', name: '电气预装线', workshop: '总装车间', type: '预装线', manager: '郑涛', status: '启用', remark: '' },
]

/* ---- 总装工位 ---- */
export const mockAssemblyWorkstationList = [
  { id: 1, code: 'ASWS001', name: '上线扫码工位', line: '总装01线', process: '上线扫码', stationType: 'online', needKeyPart: false, device: '扫码枪', status: '启用', remark: '产品上线扫码绑定工单' },
  { id: 2, code: 'ASWS002', name: '关键件绑定工位', line: '总装01线', process: '关键件绑定', stationType: 'bind', needKeyPart: true, device: '绑定终端', status: '启用', remark: '扫描整机SN后绑定关键件' },
  { id: 3, code: 'ASWS003', name: '部件组装工位1', line: '总装01线', process: '部件组装', stationType: 'process', needKeyPart: false, device: '电动工具', status: '启用', remark: '' },
  { id: 4, code: 'ASWS004', name: '电气接线工位', line: '总装01线', process: '电气接线', stationType: 'process', needKeyPart: false, device: '接线工具', status: '启用', remark: '' },
  { id: 5, code: 'ASWS005', name: '冷媒充注工位', line: '总装01线', process: '冷媒充注', stationType: 'process', needKeyPart: false, device: '冷媒充注机', status: '启用', remark: '' },
  { id: 6, code: 'ASWS006', name: '测试工位', line: '总装01线', process: '整机测试', stationType: 'process', needKeyPart: false, device: '测试台', status: '启用', remark: '' },
  { id: 7, code: 'ASWS007', name: '下线扫码工位', line: '总装01线', process: '下线扫码', stationType: 'offline', needKeyPart: false, device: '扫码枪', status: '启用', remark: '产品下线扫码完成' },
  { id: 8, code: 'ASWS008', name: '包装工位', line: '总装01线', process: '包装', stationType: 'process', needKeyPart: false, device: '打包机', status: '启用', remark: '' },
  { id: 9, code: 'ASWS009', name: '上线扫码工位', line: '总装02线', process: '上线扫码', stationType: 'online', needKeyPart: false, device: '扫码枪', status: '启用', remark: '产品上线扫码绑定工单' },
  { id: 10, code: 'ASWS010', name: '关键件绑定工位', line: '总装02线', process: '关键件绑定', stationType: 'bind', needKeyPart: true, device: '绑定终端', status: '启用', remark: '扫描整机SN后绑定关键件' },
]

/* ---- 总装班组 ---- */
export const mockAssemblyTeamList = [
  { id: 1, code: 'AST001', name: '总装一班组', line: '总装01线', leader: '张建国', memberCount: 15, status: '启用', remark: '' },
  { id: 2, code: 'AST002', name: '总装二班组', line: '总装01线', leader: '李建国', memberCount: 14, status: '启用', remark: '' },
  { id: 3, code: 'AST003', name: '总装三班组', line: '总装02线', leader: '王建国', memberCount: 12, status: '启用', remark: '' },
  { id: 4, code: 'AST004', name: '总装四班组', line: '总装02线', leader: '赵建国', memberCount: 12, status: '启用', remark: '' },
  { id: 5, code: 'AST005', name: '测试班组', line: '整机测试线', leader: '孙伟', memberCount: 6, status: '启用', remark: '' },
  { id: 6, code: 'AST006', name: '包装班组', line: '包装线', leader: '周杰', memberCount: 8, status: '启用', remark: '' },
]

/* ---- 关键件基础数据 ---- */
export const mockKeyPartDefList = [
  { id: 1, code: 'KP001', name: '压缩机KR16', category: '核心部件', spec: 'KR16/250DN5W', supplier: '格力压缩机', unit: '台', status: '启用', remark: '适用KR16/250系列' },
  { id: 2, code: 'KP002', name: '压缩机KR10', category: '核心部件', spec: 'KR10/100DN5W', supplier: '格力压缩机', unit: '台', status: '启用', remark: '适用KR10/100系列' },
  { id: 3, code: 'KP003', name: '压缩机KR15', category: '核心部件', spec: 'KR15/150DN5W', supplier: '格力压缩机', unit: '台', status: '启用', remark: '适用KR15/150系列' },
  { id: 4, code: 'KP004', name: '压缩机KR20', category: '核心部件', spec: 'KR20/200DN5W', supplier: '格力压缩机', unit: '台', status: '启用', remark: '适用KR20/200系列' },
  { id: 5, code: 'KP005', name: '控制器主板V2.3', category: '电控部件', spec: 'V2.3', supplier: '深圳电子科技', unit: '块', status: '启用', remark: '通用控制器' },
  { id: 6, code: 'KP006', name: '换热器KR16', category: '换热部件', spec: '板式换热器KR16', supplier: '佛山换热器厂', unit: '台', status: '启用', remark: '' },
  { id: 7, code: 'KP007', name: '换热器KR10', category: '换热部件', spec: '板式换热器KR10', supplier: '佛山换热器厂', unit: '台', status: '启用', remark: '' },
  { id: 8, code: 'KP008', name: '压缩机KR8', category: '核心部件', spec: 'KR8/80DN5W', supplier: '格力压缩机', unit: '台', status: '启用', remark: '适用8KW采暖机型' },
  { id: 9, code: 'KP009', name: '板式换热器', category: '换热部件', spec: 'BP-20', supplier: '佛山换热器厂', unit: '台', status: '启用', remark: '采暖机型专用' },
  { id: 10, code: 'KP010', name: '四通阀', category: '阀部件', spec: 'SHF-4', supplier: '浙江三花', unit: '个', status: '启用', remark: '采暖机型专用' },
]

/* ---- 产品关键件配置（产品需要绑定哪些关键件）---- */
export const mockProductKeyPartConfigList = [
  { id: 1, productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', keyPartNo: 'KP001', keyPartName: '压缩机KR16', required: true, qty: 1 },
  { id: 2, productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', keyPartNo: 'KP005', keyPartName: '控制器主板V2.3', required: true, qty: 1 },
  { id: 3, productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', keyPartNo: 'KP006', keyPartName: '换热器KR16', required: true, qty: 1 },
  { id: 4, productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', keyPartNo: 'KP008', keyPartName: '压缩机KR8', required: true, qty: 1 },
  { id: 5, productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', keyPartNo: 'KP005', keyPartName: '控制器主板V2.3', required: true, qty: 1 },
  { id: 6, productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', keyPartNo: 'KP009', keyPartName: '板式换热器', required: true, qty: 1 },
  { id: 7, productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', keyPartNo: 'KP010', keyPartName: '四通阀', required: true, qty: 1 },
]

/* ---- 总装关键件记录 ---- */
export const mockAssemblyKeyPartList = [
  { id: 1, workOrder: 'ASWO202606001', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', partNo: 'KP202606001', partName: '压缩机KR16', batchNo: 'COMP202606001', bindTime: '2026-06-01 09:15:00', operator: '张建国', status: '已绑定', remark: '' },
  { id: 2, workOrder: 'ASWO202606001', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', partNo: 'KP202606002', partName: '控制器主板V2.3', batchNo: 'CTRL202606001', bindTime: '2026-06-01 09:15:00', operator: '张建国', status: '已绑定', remark: '' },
  { id: 3, workOrder: 'ASWO202606001', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', partNo: 'KP202606003', partName: '换热器KR16', batchNo: 'HE202606001', bindTime: '2026-06-01 09:15:00', operator: '张建国', status: '已绑定', remark: '' },
  { id: 4, workOrder: 'ASWO202606002', productNo: '124210028X01', productName: 'KR10/100DN5W-M4FP(T17)海外', partNo: 'KP202606004', partName: '压缩机KR10', batchNo: 'COMP202606003', bindTime: '2026-06-01 09:45:00', operator: '王建国', status: '已绑定', remark: '' },
  { id: 5, workOrder: 'ASWO202606002', productNo: '124210028X01', productName: 'KR10/100DN5W-M4FP(T17)海外', partNo: 'KP202606005', partName: '控制器主板V2.3', batchNo: 'CTRL202606002', bindTime: '2026-06-01 09:45:00', operator: '王建国', status: '已绑定', remark: '' },
  { id: 6, workOrder: 'ASWO202606003', productNo: '124210029X02', productName: 'KR15/150DN5W-M4FP(T17)', partNo: 'KP202606006', partName: '压缩机KR15', batchNo: 'COMP202606005', bindTime: '2026-06-03 09:15:00', operator: '李建国', status: '已绑定', remark: '' },
  { id: 7, workOrder: 'ASWO202606003', productNo: '124210029X02', productName: 'KR15/150DN5W-M4FP(T17)', partNo: 'KP202606007', partName: '控制器主板V2.3', batchNo: 'CTRL202606005', bindTime: '2026-06-03 09:15:00', operator: '李建国', status: '已绑定', remark: '' },
  { id: 8, workOrder: 'ASWO202606003', productNo: '124210029X02', productName: 'KR15/150DN5W-M4FP(T17)', partNo: 'KP202606008', partName: '换热器KR15', batchNo: 'HE202606003', bindTime: '2026-06-03 09:15:00', operator: '李建国', status: '已绑定', remark: '' },
  { id: 9, workOrder: 'ASWO202606004', productNo: '0032004004000005', productName: '热泵户式采暖(R290 12KW)', partNo: 'KP202606009', partName: '压缩机KR12', batchNo: 'COMP202606007', bindTime: '2026-06-03 10:15:00', operator: '赵建国', status: '已绑定', remark: '' },
  { id: 10, workOrder: 'ASWO202606004', productNo: '0032004004000005', productName: '热泵户式采暖(R290 12KW)', partNo: 'KP202606010', partName: '控制器主板V2.3', batchNo: 'CTRL202606003', bindTime: '2026-06-03 10:15:00', operator: '赵建国', status: '已绑定', remark: '' },
]

/* ---- 总装关键件替换记录 ---- */
export const mockAssemblyKeyPartReplaceList = [
  { id: 1, workOrder: 'ASWO202606001', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', oldPartNo: 'COMP202606001', oldPartName: '压缩机KR16-旧', newPartNo: 'COMP202606002', newPartName: '压缩机KR16-新', reason: '压缩机噪音超标', replaceTime: '2026-06-01 10:00:00', operator: '张建国' },
  { id: 2, workOrder: 'ASWO202606002', productNo: '124210028X01', productName: 'KR10/100DN5W-M4FP(T17)海外', oldPartNo: 'COMP202606003', oldPartName: '压缩机KR10-旧', newPartNo: 'COMP202606004', newPartName: '压缩机KR10-新', reason: '压缩机启动异常', replaceTime: '2026-06-01 11:00:00', operator: '王建国' },
  { id: 3, workOrder: 'ASWO202606003', productNo: '124210029X02', productName: 'KR15/150DN5W-M4FP(T17)', oldPartNo: 'CTRL202606005', oldPartName: '控制器主板-旧', newPartNo: 'CTRL202606006', newPartName: '控制器主板-新', reason: '控制器通讯故障', replaceTime: '2026-06-03 10:30:00', operator: '李建国' },
  { id: 4, workOrder: 'ASWO202606004', productNo: '0032004004000005', productName: '热泵户式采暖(R290 12KW)', oldPartNo: 'COMP202606007', oldPartName: '压缩机KR12-旧', newPartNo: 'COMP202606008', newPartName: '压缩机KR12-新', reason: '压缩机漏氟', replaceTime: '2026-06-03 11:30:00', operator: '赵建国' },
  { id: 5, workOrder: 'ASWO202606005', productNo: '124210030X03', productName: 'KR20/200DN5W-M4FP(T17)', oldPartNo: 'HE202606009', oldPartName: '换热器KR20-旧', newPartNo: 'HE202606010', newPartName: '换热器KR20-新', reason: '换热器焊接不良', replaceTime: '2026-06-04 11:00:00', operator: '孙伟' },
  { id: 6, workOrder: 'ASWO202606001', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', oldPartNo: 'CTRL202606001', oldPartName: '控制器主板-旧', newPartNo: 'CTRL202606007', newPartName: '控制器主板-新', reason: '控制器版本错误', replaceTime: '2026-06-01 09:30:00', operator: '张建国' },
  { id: 7, workOrder: 'ASWO202606002', productNo: '124210028X01', productName: 'KR10/100DN5W-M4FP(T17)海外', oldPartNo: 'COMP202606005', oldPartName: '压缩机KR10-旧', newPartNo: 'COMP202606009', newPartName: '压缩机KR10-新', reason: '压缩机型号不匹配', replaceTime: '2026-06-01 10:15:00', operator: '王建国' },
  { id: 8, workOrder: 'ASWO202606003', productNo: '124210029X02', productName: 'KR15/150DN5W-M4FP(T17)', oldPartNo: 'HE202606003', oldPartName: '换热器KR15-旧', newPartNo: 'HE202606011', newPartName: '换热器KR15-新', reason: '换热器尺寸偏差', replaceTime: '2026-06-03 10:45:00', operator: '李建国' },
  { id: 9, workOrder: 'ASWO202606004', productNo: '0032004004000005', productName: '热泵户式采暖(R290 12KW)', oldPartNo: 'CTRL202606003', oldPartName: '控制器主板-旧', newPartNo: 'CTRL202606008', newPartName: '控制器主板-新', reason: '控制器烧毁', replaceTime: '2026-06-03 11:15:00', operator: '赵建国' },
  { id: 10, workOrder: 'ASWO202606005', productNo: '124210030X03', productName: 'KR20/200DN5W-M4FP(T17)', oldPartNo: 'COMP202606011', oldPartName: '压缩机KR20-旧', newPartNo: 'COMP202606012', newPartName: '压缩机KR20-新', reason: '压缩机异响', replaceTime: '2026-06-04 11:30:00', operator: '孙伟' },
]

/* ---- 生产日报 ---- */
export const mockDailyReportList = [
  { id: 1, date: '2026-07-23', orderNo: 'WO2025110001', materialName: '内框左盖组件', type: '前工序', planQty: 176, actualQty: 176, defectQty: 2, rate: 98.5 },
  { id: 2, date: '2026-07-23', orderNo: 'WO2025110002', materialName: '外壳筒身', type: '前工序', planQty: 500, actualQty: 320, defectQty: 3, rate: 97.8 },
  { id: 3, date: '2026-07-23', orderNo: 'ASWO202606001', materialName: '热泵热水机', type: '总装', planQty: 50, actualQty: 25, defectQty: 1, rate: 99.2 },
  { id: 4, date: '2026-07-22', orderNo: 'WO2025110005', materialName: '组合端盖', type: '前工序', planQty: 2017, actualQty: 2017, defectQty: 0, rate: 100 },
  { id: 5, date: '2026-07-22', orderNo: 'ASWO202606004', materialName: '热泵户式采暖', type: '总装', planQty: 75, actualQty: 75, defectQty: 1, rate: 98.8 },
  { id: 6, date: '2026-07-22', orderNo: 'WO2025110004', materialName: '内胆组件', type: '前工序', planQty: 800, actualQty: 500, defectQty: 3, rate: 96.2 },
  { id: 7, date: '2026-07-21', orderNo: 'ASWO202606003', materialName: 'KR15/150DN5W-M4FP', type: '总装', planQty: 60, actualQty: 30, defectQty: 0, rate: 99.0 },
  { id: 8, date: '2026-07-21', orderNo: 'WO2025110008', materialName: '内胆组件(460)', type: '前工序', planQty: 600, actualQty: 600, defectQty: 2, rate: 98.2 },
  { id: 9, date: '2026-07-20', orderNo: 'ASWO202606006', materialName: '热泵户式采暖(16KW)', type: '总装', planQty: 55, actualQty: 55, defectQty: 0, rate: 100 },
  { id: 10, date: '2026-07-20', orderNo: 'WO2025110011', materialName: '外壳筒身(80L)', type: '前工序', planQty: 500, actualQty: 500, defectQty: 1, rate: 99.5 },
]

/* ==================== 质量管理 ==================== */

/* ---- IQC来料检验 ---- */
export const mockIncomingInspectionList = [
  { id: 1, checkNo: 'IQC202607001', purchaseOrderNo: 'PO20260723001', lineNo: 1, supplier: '佛山五金制品有限公司', materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102', qty: 2000, checkType: '全检', checkResult: '合格', checker: '质检员A', checkTime: '2026-07-23 09:00:00', status: '已完成' },
  { id: 2, checkNo: 'IQC202607002', purchaseOrderNo: 'PO20260723002', lineNo: 1, supplier: '东莞精密零件厂', materialNo: '302202135', materialName: '内胆组件', spec: '已搪瓷 1.8×412', qty: 500, checkType: '抽检', checkResult: '合格', checker: '质检员B', checkTime: '2026-07-23 10:00:00', status: '已完成' },
  { id: 3, checkNo: 'IQC202607003', purchaseOrderNo: 'PO20260722001', lineNo: 1, supplier: '深圳电子科技有限公司', materialNo: '124210028X01', materialName: '控制器主板', spec: 'V2.3', qty: 100, checkType: '全检', checkResult: '不合格', checker: '质检员A', checkTime: '2026-07-23 11:00:00', status: '已完成' },
  { id: 4, checkNo: 'IQC202607004', purchaseOrderNo: 'PO20260722002', lineNo: 1, supplier: '佛山五金制品有限公司', materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', qty: 800, checkType: '抽检', checkResult: '合格', checker: '质检员C', checkTime: '2026-07-22 09:00:00', status: '已完成' },
  { id: 5, checkNo: 'IQC202607005', purchaseOrderNo: 'PO20260721001', lineNo: 1, supplier: '东莞精密零件厂', materialNo: '302303014000013', materialName: '组合端盖', spec: '白色PP磨砂面', qty: 3000, checkType: '抽检', checkResult: '合格', checker: '质检员B', checkTime: '2026-07-22 10:00:00', status: '已完成' },
  { id: 6, checkNo: 'IQC202607006', purchaseOrderNo: 'PO20260721002', lineNo: 1, supplier: '广州化工有限公司', materialNo: 'SP000001', materialName: '润滑油', spec: '46#液压油 18L', qty: 20, checkType: '全检', checkResult: '合格', checker: '质检员A', checkTime: '2026-07-21 09:00:00', status: '已完成' },
  { id: 7, checkNo: 'IQC202607007', purchaseOrderNo: 'PO20260720001', lineNo: 1, supplier: '东莞精密零件厂', materialNo: '302202136', materialName: '内胆组件(460)', spec: '已搪瓷 1.8×460', qty: 600, checkType: '抽检', checkResult: '待判定', checker: '质检员C', checkTime: '2026-07-23 14:00:00', status: '检验中' },
  { id: 8, checkNo: 'IQC202607008', purchaseOrderNo: 'PO20260720002', lineNo: 1, supplier: '佛山五金制品有限公司', materialNo: '330000026', materialName: '外壳筒身(80L)', spec: 'HC23426 80L', qty: 500, checkType: '抽检', checkResult: '合格', checker: '质检员A', checkTime: '2026-07-20 09:00:00', status: '已完成' },
  { id: 9, checkNo: 'IQC202607009', purchaseOrderNo: 'PO20260719001', lineNo: 1, supplier: '佛山五金制品有限公司', materialNo: '330000024', materialName: '外壳筒身(60L)', spec: 'HC23426 60L', qty: 200, checkType: '抽检', checkResult: '合格', checker: '质检员B', checkTime: '2026-07-20 10:00:00', status: '已完成' },
  { id: 10, checkNo: 'IQC202607010', purchaseOrderNo: 'PO20260719001', lineNo: 1, supplier: '东莞精密零件厂', materialNo: '302303014000014', materialName: '组合端盖(黑色)', spec: '黑色PP磨砂面', qty: 1500, checkType: '抽检', checkResult: '合格', checker: '质检员C', checkTime: '2026-07-19 09:00:00', status: '已完成' },
]

/* ---- IPQC过程检验 ---- */
export const mockProcessInspectionList = [
  { id: 1, checkNo: 'PQC202607001', checkType: '首检', checkStatus: '已完成', workOrder: 'WO2025110001', materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102 18×946C', qty: 176, process: '冲压', result: '合格', method: '全检', factory: '钣金车间' },
  { id: 2, checkNo: 'PQC202607002', checkType: '巡检', checkStatus: '已完成', workOrder: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', qty: 500, process: '喷涂', result: '合格', method: '抽检', factory: '钣金车间' },
  { id: 3, checkNo: 'PQC202607003', checkType: '首检', checkStatus: '已完成', workOrder: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', spec: '已搪瓷 1.8×412×1280', qty: 800, process: '冲压', result: '不合格', method: '全检', factory: '钣金车间' },
  { id: 4, checkNo: 'PQC202607004', checkType: '巡检', checkStatus: '已完成', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', spec: 'KR16/250DN5W-D8', qty: 50, process: '总装', result: '合格', method: '抽检', factory: '总装车间' },
  { id: 5, checkNo: 'PQC202607005', checkType: '抽检', checkStatus: '已完成', workOrder: 'WO2025110006', materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102 18×946C', qty: 300, process: '冲压', result: '合格', method: '抽检', factory: '钣金车间' },
  { id: 6, checkNo: 'PQC202607006', checkType: '首检', checkStatus: '已完成', workOrder: 'WO2025110009', materialNo: '330000169', materialName: '内框右盖组件', spec: 'DS80A2.0103 18×946C', qty: 400, process: '冲压', result: '合格', method: '全检', factory: '钣金车间' },
  { id: 7, checkNo: 'PQC202607007', checkType: '巡检', checkStatus: '检验中', workOrder: 'ASWO202606003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', spec: 'KR15/150DN5W-M4E', qty: 60, process: '总装', result: '待判定', method: '抽检', factory: '总装车间', sampleCount: 5, checkMode: 'quantitative', checkItems: [
    { name: '额定制热量', unit: 'kW', target: 15, min: 14.25, max: 15.75 },
    { name: 'COP', unit: '', target: 4.0, min: 3.8, max: null },
    { name: '噪音', unit: 'dB(A)', target: 50, min: null, max: 52 },
  ] },
  { id: 8, checkNo: 'PQC202607008', checkType: '全检', checkStatus: '已完成', workOrder: 'WO2025110005', materialNo: '302303014000013', materialName: '组合端盖', spec: '白色PP磨砂面', qty: 2017, process: '折弯', result: '合格', method: '全检', factory: '钣金车间' },
  { id: 9, checkNo: 'PQC202607009', checkType: '首检', checkStatus: '已完成', workOrder: 'WO2025110008', materialNo: '302202136', materialName: '内胆组件', spec: '已搪瓷 1.8×460×1300', qty: 600, process: '搪瓷', result: '合格', method: '全检', factory: '钣金车间' },
  { id: 10, checkNo: 'PQC202607010', checkType: '巡检', checkStatus: '已完成', workOrder: 'ASWO202606005', materialNo: '124210030X03', materialName: 'KR20/200DN5W-M4FP', spec: 'KR20/200DN5W-M4E', qty: 45, process: '总装', result: '合格', method: '抽检', factory: '总装车间' },
]

/* ---- OQC检验 ---- */
export const mockOqcInspectionList = [
  { id: 1, checkNo: 'OQC202607001', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', spec: 'KR16/250DN5W-D8', qty: 25, checkResult: '合格', checker: '质检员A', checkTime: '2026-07-23 11:00:00', status: '已完成' },
  { id: 2, checkNo: 'OQC202607002', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', spec: 'KR10/100DN5W-M4E', qty: 40, checkResult: '合格', checker: '质检员B', checkTime: '2026-07-23 12:00:00', status: '已完成' },
  { id: 3, checkNo: 'OQC202607003', workOrder: 'ASWO202606003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', spec: 'KR15/150DN5W-M4E', qty: 30, checkResult: '不合格', checker: '质检员A', checkTime: '2026-07-23 14:00:00', status: '已完成' },
  { id: 4, checkNo: 'OQC202607004', workOrder: 'ASWO202606004', materialNo: '0032004004000005', materialName: '热泵户式采暖', spec: 'R290 12KW', qty: 75, checkResult: '合格', checker: '质检员C', checkTime: '2026-07-22 11:00:00', status: '已完成' },
  { id: 5, checkNo: 'OQC202607005', workOrder: 'ASWO202606005', materialNo: '124210030X03', materialName: 'KR20/200DN5W-M4FP', spec: 'KR20/200DN5W-M4E', qty: 20, checkResult: '待判定', checker: '质检员B', checkTime: '2026-07-23 15:00:00', status: '检验中', sampleCount: 3, checkMode: 'quantitative', checkItems: [
    { name: '额定制热量', unit: 'kW', target: 20, min: 19, max: 21 },
    { name: 'COP', unit: '', target: 4.2, min: 4.0, max: null },
    { name: '噪音', unit: 'dB(A)', target: 48, min: null, max: 50 },
    { name: '外观', unit: '', target: null, min: null, max: null },
  ] },
  { id: 6, checkNo: 'OQC202607006', workOrder: 'ASWO202606006', materialNo: '0032004004000006', materialName: '热泵户式采暖', spec: 'R290 16KW', qty: 55, checkResult: '合格', checker: '质检员A', checkTime: '2026-07-22 14:00:00', status: '已完成' },
  { id: 7, checkNo: 'OQC202607007', workOrder: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机', spec: 'KR16/250DN5W-D8', qty: 10, checkResult: '合格', checker: '质检员C', checkTime: '2026-07-21 11:00:00', status: '已完成' },
  { id: 8, checkNo: 'OQC202607008', workOrder: 'ASWO202606002', materialNo: '124210028X01', materialName: 'KR10/100DN5W-M4FP', spec: 'KR10/100DN5W-M4E', qty: 20, checkResult: '合格', checker: '质检员A', checkTime: '2026-07-21 14:00:00', status: '已完成' },
  { id: 9, checkNo: 'OQC202607009', workOrder: 'ASWO202606004', materialNo: '0032004004000005', materialName: '热泵户式采暖', spec: 'R290 12KW', qty: 30, checkResult: '合格', checker: '质检员B', checkTime: '2026-07-20 11:00:00', status: '已完成' },
  { id: 10, checkNo: 'OQC202607010', workOrder: 'ASWO202606006', materialNo: '0032004004000006', materialName: '热泵户式采暖', spec: 'R290 16KW', qty: 25, checkResult: '合格', checker: '质检员C', checkTime: '2026-07-20 14:00:00', status: '已完成' },
]

/* ---- 检验配置 ---- */
export const mockInspectionConfigList = [
  { id: 1, configNo: 'QC001', configName: '内框左盖组件来料检验', inspectionType: '来料检验', matchType: '物料编码', matchValue: '330000168', sampleType: 'aql', sampleParam: '', triggerCondition: '来料批次', status: '启用' },
  { id: 2, configNo: 'QC002', configName: '外壳筒身来料检验', inspectionType: '来料检验', matchType: '物料编码', matchValue: '330000025', sampleType: 'aql', sampleParam: '', triggerCondition: '来料批次', status: '启用' },
  { id: 3, configNo: 'QC003', configName: '控制器主板来料检验', inspectionType: '来料检验', matchType: '物料编码', matchValue: '124210028X01', sampleType: 'full', sampleParam: '', triggerCondition: '来料批次', status: '启用' },
  { id: 4, configNo: 'QC004', configName: '热泵热水机过程首检', inspectionType: '过程检验', matchType: '物料分类', matchValue: '成品', sampleType: 'fixed', sampleParam: '每工单首件', triggerCondition: '工单开工', status: '启用' },
  { id: 5, configNo: 'QC005', configName: '钣金件过程巡检', inspectionType: '过程检验', matchType: '物料分类', matchValue: '钣金件', sampleType: 'fixed', sampleParam: '每2小时', triggerCondition: '定时', status: '启用' },
  { id: 6, configNo: 'QC006', configName: '内胆组件过程检验', inspectionType: '过程检验', matchType: '物料编码', matchValue: '302202135', sampleType: 'aql', sampleParam: '', triggerCondition: '批次', status: '启用' },
  { id: 7, configNo: 'QC007', configName: '热泵热水机OQC', inspectionType: 'OQC', matchType: '物料编码', matchValue: '0032001005000005', sampleType: 'aql', sampleParam: '', triggerCondition: '下线', status: '启用' },
  { id: 8, configNo: 'QC008', configName: '热泵户式采暖OQC', inspectionType: 'OQC', matchType: '物料编码', matchValue: '0032004004000005', sampleType: 'aql', sampleParam: '', triggerCondition: '下线', status: '启用' },
  { id: 9, configNo: 'QC009', configName: '组合端盖过程检验', inspectionType: '过程检验', matchType: '物料编码', matchValue: '302303014000013', sampleType: 'aql', sampleParam: '', triggerCondition: '批次', status: '启用' },
  { id: 10, configNo: 'QC010', configName: '润滑油来料检验', inspectionType: '来料检验', matchType: '物料编码', matchValue: 'SP000001', sampleType: 'fixed', sampleParam: '每批次', triggerCondition: '来料批次', status: '启用' },
]

/* ---- 不合格品处理(NCR) ---- */
export const mockNcrList = [
  { id: 1, ncrNo: 'NCR202607001', sourceCheckNo: 'PQC202607003', workOrder: 'WO2025110004', materialNo: '302202135', materialName: '内胆组件', defectDesc: '搪瓷厚度不均匀', defectQty: 5, action: '返工', actionType: '返工', handler: 'admin', remark: '重新搪瓷处理', status: '已关闭', createTime: '2026-07-23 09:00:00' },
  { id: 2, ncrNo: 'NCR202607002', sourceCheckNo: 'IQC202607003', workOrder: '', materialNo: '124210028X01', materialName: '控制器主板', defectDesc: '通讯模块故障', defectQty: 3, action: '报废', actionType: '报废', handler: 'admin', remark: '供应商质量问题', status: '已关闭', createTime: '2026-07-23 11:30:00' },
  { id: 3, ncrNo: 'NCR202607003', sourceCheckNo: 'OQC202607003', workOrder: 'ASWO202606003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', defectDesc: '压缩机噪音超标', defectQty: 2, action: '返工', actionType: '返工', handler: 'admin', remark: '更换压缩机', status: '处理中', createTime: '2026-07-23 14:30:00' },
  { id: 4, ncrNo: 'NCR202607004', sourceCheckNo: 'PQC202607002', workOrder: 'WO2025110002', materialNo: '330000025', materialName: '外壳筒身', defectDesc: '喷涂不均匀', defectQty: 8, action: '返工', actionType: '返工', handler: 'admin', remark: '重新喷涂', status: '已关闭', createTime: '2026-07-23 10:30:00' },
  { id: 5, ncrNo: 'NCR202607005', sourceCheckNo: 'IQC202607005', workOrder: '', materialNo: '302303014000013', materialName: '组合端盖', defectDesc: '密封圈安装不到位', defectQty: 12, action: '让步接收', actionType: '让步接收', handler: 'admin', remark: '降级使用', status: '已关闭', createTime: '2026-07-22 10:30:00' },
  { id: 6, ncrNo: 'NCR202607006', sourceCheckNo: 'OQC202607006', workOrder: 'ASWO202606006', materialNo: '0032004004000006', materialName: '热泵户式采暖', defectDesc: '外观划伤', defectQty: 1, action: '返工', actionType: '返工', handler: 'admin', remark: '补漆处理', status: '已关闭', createTime: '2026-07-22 14:30:00' },
  { id: 7, ncrNo: 'NCR202607007', sourceCheckNo: 'PQC202607006', workOrder: 'WO2025110009', materialNo: '330000169', materialName: '内框右盖组件', defectDesc: '尺寸偏差', defectQty: 6, action: '返工', actionType: '返工', handler: 'admin', remark: '重新冲压', status: '处理中', createTime: '2026-07-22 09:00:00' },
  { id: 8, ncrNo: 'NCR202607008', sourceCheckNo: 'IQC202607008', workOrder: '', materialNo: '330000026', materialName: '外壳筒身(80L)', defectDesc: '焊接强度不足', defectQty: 4, action: '返工', actionType: '返工', handler: 'admin', remark: '补焊处理', status: '已关闭', createTime: '2026-07-20 10:30:00' },
  { id: 9, ncrNo: 'NCR202607009', sourceCheckNo: 'OQC202607009', workOrder: 'ASWO202606004', materialNo: '0032004004000005', materialName: '热泵户式采暖', defectDesc: '接线端子松动', defectQty: 2, action: '返工', actionType: '返工', handler: 'admin', remark: '重新接线', status: '已关闭', createTime: '2026-07-20 11:30:00' },
  { id: 10, ncrNo: 'NCR202607010', sourceCheckNo: 'PQC202607009', workOrder: 'WO2025110008', materialNo: '302202136', materialName: '内胆组件(460)', defectDesc: '搪瓷表面有气泡', defectQty: 7, action: '返工', actionType: '返工', handler: 'admin', remark: '重新搪瓷', status: '处理中', createTime: '2026-07-21 09:00:00' },
]

/* ==================== 设备管理 ==================== */

/* ---- 设备分类 ---- */
export const mockEquipmentCategoryList = [
  { id: 1, code: 'EC001', name: '冲压设备', description: '数控冲床、液压机等冲压加工设备', status: '启用', remark: '' },
  { id: 2, code: 'EC002', name: '折弯设备', description: '液压折弯机、折弯中心等折弯加工设备', status: '启用', remark: '' },
  { id: 3, code: 'EC003', name: '切割设备', description: '激光切割机、等离子切割机等切割设备', status: '启用', remark: '' },
  { id: 4, code: 'EC004', name: '焊接设备', description: '点焊机、弧焊机、激光焊机等焊接设备', status: '启用', remark: '' },
  { id: 5, code: 'EC005', name: '喷涂设备', description: '喷涂线、粉末喷涂机等表面处理设备', status: '启用', remark: '' },
  { id: 6, code: 'EC006', name: '搪瓷设备', description: '搪瓷炉、烧结炉等搪瓷加工设备', status: '启用', remark: '' },
  { id: 7, code: 'EC007', name: '充注设备', description: '冷媒充注机、真空泵等充注设备', status: '启用', remark: '' },
  { id: 8, code: 'EC008', name: '检测设备', description: '检漏仪、测试台、安规测试仪等检测设备', status: '启用', remark: '' },
  { id: 9, code: 'EC009', name: '包装设备', description: '打包机、缠绕机、贴标机等包装设备', status: '启用', remark: '' },
  { id: 10, code: 'EC010', name: '辅助设备', description: '空压机、冷却塔、除尘器等辅助设备', status: '启用', remark: '' },
  { id: 11, code: 'EC011', name: '起重设备', description: '行车、叉车、升降机等起重搬运设备', status: '启用', remark: '' },
  { id: 12, code: 'EC012', name: '输送设备', description: '输送线、AGV、滚筒线等物流输送设备', status: '启用', remark: '' },
]

/* ---- 设备台账 ---- */
export const mockEquipmentList = [
  { id: 1, code: 'DJ001', name: '数控冲床1号', model: 'JH21-250', type: '冲压设备', workshop: '钣金车间', line: '冲压线1', manufacturer: '济南压力机厂', purchaseDate: '2023-06-15', status: '运行中' },
  { id: 2, code: 'DJ002', name: '数控冲床2号', model: 'JH21-160', type: '冲压设备', workshop: '钣金车间', line: '冲压线1', manufacturer: '济南压力机厂', purchaseDate: '2023-06-15', status: '运行中' },
  { id: 3, code: 'DJ003', name: '液压折弯机', model: 'WC67Y-200', type: '折弯设备', workshop: '钣金车间', line: '折弯线1', manufacturer: '南京金方圆', purchaseDate: '2023-08-20', status: '运行中' },
  { id: 4, code: 'DJ004', name: '激光切割机', model: 'GLS-3015', type: '切割设备', workshop: '钣金车间', line: '开料线1', manufacturer: '大族激光', purchaseDate: '2024-01-10', status: '运行中' },
  { id: 5, code: 'DJ005', name: '点焊机1号', model: 'DN-100', type: '焊接设备', workshop: '钣金车间', line: '焊接线1', manufacturer: '上海梅达', purchaseDate: '2023-09-01', status: '待机' },
  { id: 6, code: 'DJ006', name: '喷涂线1号', model: 'PT-500', type: '喷涂设备', workshop: '钣金车间', line: '喷涂线1', manufacturer: '东莞涂装', purchaseDate: '2023-07-15', status: '运行中' },
  { id: 7, code: 'DJ007', name: '搪瓷炉1号', model: 'TL-800', type: '搪瓷设备', workshop: '钣金车间', line: '搪瓷线1', manufacturer: '佛山搪瓷设备', purchaseDate: '2023-05-20', status: '运行中' },
  { id: 8, code: 'DJ008', name: '冷媒充注机', model: 'RF-200', type: '充注设备', workshop: '总装车间', line: '冷媒充注线', manufacturer: '珠海冷媒', purchaseDate: '2024-02-01', status: '运行中' },
  { id: 9, code: 'DJ009', name: '检漏仪', model: 'LD-500', type: '检测设备', workshop: '总装车间', line: '总装01线', manufacturer: '成都检漏', purchaseDate: '2024-03-15', status: '维修中' },
  { id: 10, code: 'DJ010', name: '打包机1号', model: 'PK-100', type: '包装设备', workshop: '总装车间', line: '包装线', manufacturer: '苏州包装', purchaseDate: '2023-10-01', status: '运行中' },
  { id: 11, code: 'DJ011', name: '空压机', model: 'GA-37', type: '辅助设备', workshop: '钣金车间', line: '', manufacturer: '阿特拉斯', purchaseDate: '2023-04-01', status: '运行中' },
  { id: 12, code: 'DJ012', name: '数控冲床3号', model: 'JH21-110', type: '冲压设备', workshop: '钣金车间', line: '冲压线2', manufacturer: '济南压力机厂', purchaseDate: '2024-06-01', status: '已停机' },
]

/* ---- 设备点检 ---- */
export const mockEquipmentCheckList = [
  {
    id: 1, checkNo: 'DEC202607001', equipCode: 'DJ001', equipName: '数控冲床1号', status: '已完成',
    items: [
      { project: '润滑油位检查', standard: '油位在标尺上下线之间', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:00:00' },
      { project: '模具间隙检测', standard: '间隙≤0.5mm', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:02:00' },
      { project: '安全装置测试', standard: '急停/光幕灵敏有效', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:05:00' },
      { project: '气压检查', standard: '0.5-0.7MPa', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:08:00' },
      { project: '运行声音检查', standard: '无异响、无异常振动', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:10:00' },
    ],
  },
  {
    id: 2, checkNo: 'DEC202607002', equipCode: 'DJ002', equipName: '数控冲床2号', status: '已完成',
    items: [
      { project: '润滑油位检查', standard: '油位在标尺上下线之间', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:00:00' },
      { project: '模具间隙检测', standard: '间隙≤0.5mm', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:03:00' },
      { project: '安全装置测试', standard: '急停/光幕灵敏有效', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:05:00' },
      { project: '气压检查', standard: '0.5-0.7MPa', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:08:00' },
      { project: '运行声音检查', standard: '无异响、无异常振动', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:10:00' },
    ],
  },
  {
    id: 3, checkNo: 'DEC202607003', equipCode: 'DJ003', equipName: '液压折弯机', status: '已完成',
    items: [
      { project: '液压油位检查', standard: '油位≥红线', result: '异常', checker: '操作员C', checkTime: '2026-07-23 08:15:00' },
      { project: '模具状态确认', standard: '模具无裂纹/磨损', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:18:00' },
      { project: '安全光栅测试', standard: '遮光时立即停机', result: '异常', checker: '操作员C', checkTime: '2026-07-23 08:20:00' },
      { project: '油管密封检查', standard: '无渗漏', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:22:00' },
      { project: '压力表校验', standard: '示值误差≤±1%', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:25:00' },
    ],
  },
  {
    id: 4, checkNo: 'DEC202607004', equipCode: 'DJ004', equipName: '激光切割机', status: '已完成',
    items: [
      { project: '冷却水位检查', standard: '水位在上下线之间', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:30:00' },
      { project: '镜片清洁度确认', standard: '无污渍、无划痕', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:32:00' },
      { project: '气体压力检测', standard: '0.8-1.2MPa', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:35:00' },
      { project: '光路校准检查', standard: '焦点位置正确', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:38:00' },
      { project: '排烟系统测试', standard: '排烟顺畅无堵塞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:40:00' },
    ],
  },
  {
    id: 5, checkNo: 'DEC202607005', equipCode: 'DJ005', equipName: '点焊机1号', status: '已完成',
    items: [
      { project: '电极头磨损检查', standard: '电极头直径≥8mm', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:00:00' },
      { project: '冷却水流量检测', standard: '流量≥5L/min', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:03:00' },
      { project: '气路密封测试', standard: '保压30s不下降', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:06:00' },
      { project: '焊接电流校准', standard: '偏差≤±5%', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:10:00' },
      { project: '接地检查', standard: '接地电阻≤4Ω', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:12:00' },
    ],
  },
  {
    id: 6, checkNo: 'DEC202607006', equipCode: 'DJ006', equipName: '喷涂线1号', status: '已完成',
    items: [
      { project: '喷嘴状态检查', standard: '喷嘴无堵塞、雾化均匀', result: '正常', checker: '操作员E', checkTime: '2026-07-23 08:00:00' },
      { project: '供粉系统压力检测', standard: '0.3-0.5MPa', result: '正常', checker: '操作员E', checkTime: '2026-07-23 08:05:00' },
      { project: '回收系统测试', standard: '回收效率≥95%', result: '正常', checker: '操作员E', checkTime: '2026-07-23 08:10:00' },
      { project: '通风排风检查', standard: '风速≥0.5m/s', result: '正常', checker: '操作员E', checkTime: '2026-07-23 08:15:00' },
      { project: '输送链润滑', standard: '链条润滑良好无异响', result: '正常', checker: '操作员E', checkTime: '2026-07-23 08:18:00' },
    ],
  },
  {
    id: 7, checkNo: 'DEC202607007', equipCode: 'DJ007', equipName: '搪瓷炉1号', status: '已完成',
    items: [
      { project: '温度曲线校验', standard: '炉温偏差≤±5℃', result: '正常', checker: '操作员F', checkTime: '2026-07-23 08:00:00' },
      { project: '炉门密封检查', standard: '密封条完好无破损', result: '正常', checker: '操作员F', checkTime: '2026-07-23 08:08:00' },
      { project: '排风系统测试', standard: '排风量正常', result: '正常', checker: '操作员F', checkTime: '2026-07-23 08:12:00' },
      { project: '加热元件检查', standard: '无烧损、电阻正常', result: '正常', checker: '操作员F', checkTime: '2026-07-23 08:15:00' },
      { project: '保温层检查', standard: '保温层无脱落', result: '正常', checker: '操作员F', checkTime: '2026-07-23 08:18:00' },
    ],
  },
  {
    id: 8, checkNo: 'DEC202607008', equipCode: 'DJ008', equipName: '冷媒充注机', status: '已完成',
    items: [
      { project: '冷媒压力检测', standard: '0.3-0.8MPa', result: '正常', checker: '操作员G', checkTime: '2026-07-23 08:00:00' },
      { project: '称重精度校准', standard: '偏差≤±5g', result: '正常', checker: '操作员G', checkTime: '2026-07-23 08:05:00' },
      { project: '管路密封测试', standard: '保压无泄漏', result: '正常', checker: '操作员G', checkTime: '2026-07-23 08:10:00' },
      { project: '真空度检查', standard: '真空度≤10Pa', result: '正常', checker: '操作员G', checkTime: '2026-07-23 08:15:00' },
      { project: '安全阀校验', standard: '起跳压力正确', result: '正常', checker: '操作员G', checkTime: '2026-07-23 08:18:00' },
    ],
  },
  {
    id: 9, checkNo: 'DEC202607009', equipCode: 'DJ010', equipName: '打包机1号', status: '已完成',
    items: [
      { project: '打包带余量检查', standard: '余量≥整卷20%', result: '正常', checker: '操作员H', checkTime: '2026-07-23 08:00:00' },
      { project: '加热温度检测', standard: '120±10℃', result: '正常', checker: '操作员H', checkTime: '2026-07-23 08:03:00' },
      { project: '捆扎力度测试', standard: '拉力≥50N', result: '正常', checker: '操作员H', checkTime: '2026-07-23 08:06:00' },
      { project: '切刀状态确认', standard: '刀口锋利无缺口', result: '正常', checker: '操作员H', checkTime: '2026-07-23 08:09:00' },
      { project: '安全防护检查', standard: '防护罩完好', result: '正常', checker: '操作员H', checkTime: '2026-07-23 08:12:00' },
    ],
  },
  {
    id: 10, checkNo: 'DEC202607010', equipCode: 'DJ011', equipName: '空压机', status: '已完成',
    items: [
      { project: '油位检查', standard: '油位在上下线之间', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:00:00' },
      { project: '气压检测', standard: '0.6-0.8MPa', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:05:00' },
      { project: '滤芯状态检查', standard: '无堵塞、无破损', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:10:00' },
      { project: '冷凝水排放', standard: '排放后无水流出', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:12:00' },
      { project: '安全阀测试', standard: '起跳压力≤0.9MPa', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:15:00' },
    ],
  },
]

/* ---- 设备巡检 ---- */
export const mockEquipmentPatrolList = [
  {
    id: 1, patrolNo: 'DEP202607001', equipCode: 'DJ001', equipName: '数控冲床1号', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '运行状态检查', standard: '设备运行平稳无异常', result: '正常', checker: '设备员A', checkTime: '2026-07-23 10:00:00' },
      { project: '异响检测', standard: '无异常敲击/摩擦声', result: '正常', checker: '设备员A', checkTime: '2026-07-23 10:03:00' },
      { project: '温度测量', standard: '轴承温度≤75℃', result: '正常', checker: '设备员A', checkTime: '2026-07-23 10:06:00' },
      { project: '振动检测', standard: '振动值≤4.5mm/s', result: '正常', checker: '设备员A', checkTime: '2026-07-23 10:08:00' },
      { project: '润滑检查', standard: '润滑油位正常、油质良好', result: '正常', checker: '设备员A', checkTime: '2026-07-23 10:10:00' },
    ],
  },
  {
    id: 2, patrolNo: 'DEP202607002', equipCode: 'DJ003', equipName: '液压折弯机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '液压系统压力检查', standard: '系统压力12-15MPa', result: '异常', checker: '设备员B', checkTime: '2026-07-23 10:30:00' },
      { project: '模具状态确认', standard: '模具无裂纹/磨损', result: '正常', checker: '设备员B', checkTime: '2026-07-23 10:33:00' },
      { project: '精度检测', standard: '折弯角度偏差≤±0.5°', result: '正常', checker: '设备员B', checkTime: '2026-07-23 10:35:00' },
      { project: '油温检查', standard: '油温≤60℃', result: '异常', checker: '设备员B', checkTime: '2026-07-23 10:38:00' },
      { project: '管路密封检查', standard: '无渗漏', result: '正常', checker: '设备员B', checkTime: '2026-07-23 10:40:00' },
    ],
  },
  {
    id: 3, patrolNo: 'DEP202607003', equipCode: 'DJ004', equipName: '激光切割机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '光路系统清洁度检查', standard: '镜片无污渍、光路通畅', result: '正常', checker: '设备员A', checkTime: '2026-07-23 11:00:00' },
      { project: '冷却系统检查', standard: '冷却水温≤35℃', result: '正常', checker: '设备员A', checkTime: '2026-07-23 11:05:00' },
      { project: '气路压力检测', standard: '0.8-1.2MPa', result: '正常', checker: '设备员A', checkTime: '2026-07-23 11:08:00' },
      { project: '镜片状态确认', standard: '无烧损、无划痕', result: '正常', checker: '设备员A', checkTime: '2026-07-23 11:10:00' },
      { project: '排烟系统测试', standard: '排烟顺畅无堵塞', result: '正常', checker: '设备员A', checkTime: '2026-07-23 11:12:00' },
    ],
  },
  {
    id: 4, patrolNo: 'DEP202607004', equipCode: 'DJ006', equipName: '喷涂线1号', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '喷嘴雾化状态检查', standard: '雾化均匀无滴漏', result: '正常', checker: '设备员C', checkTime: '2026-07-23 14:00:00' },
      { project: '供粉系统压力检测', standard: '0.3-0.5MPa', result: '正常', checker: '设备员C', checkTime: '2026-07-23 14:05:00' },
      { project: '通风排风检查', standard: '风速≥0.5m/s', result: '正常', checker: '设备员C', checkTime: '2026-07-23 14:10:00' },
      { project: '输送链运行检查', standard: '运行平稳无异响', result: '正常', checker: '设备员C', checkTime: '2026-07-23 14:15:00' },
      { project: '回收系统测试', standard: '回收效率≥95%', result: '正常', checker: '设备员C', checkTime: '2026-07-23 14:18:00' },
    ],
  },
  {
    id: 5, patrolNo: 'DEP202607005', equipCode: 'DJ007', equipName: '搪瓷炉1号', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '炉温曲线校验', standard: '炉温偏差≤±5℃', result: '正常', checker: '设备员B', checkTime: '2026-07-23 14:30:00' },
      { project: '排风系统测试', standard: '排风量正常', result: '正常', checker: '设备员B', checkTime: '2026-07-23 14:33:00' },
      { project: '炉门密封检查', standard: '密封条完好无破损', result: '正常', checker: '设备员B', checkTime: '2026-07-23 14:36:00' },
      { project: '加热元件检查', standard: '无烧损、电阻正常', result: '正常', checker: '设备员B', checkTime: '2026-07-23 14:40:00' },
      { project: '保温层检查', standard: '保温层无脱落', result: '正常', checker: '设备员B', checkTime: '2026-07-23 14:42:00' },
    ],
  },
  {
    id: 6, patrolNo: 'DEP202607006', equipCode: 'DJ008', equipName: '冷媒充注机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '管路密封测试', standard: '保压无泄漏', result: '正常', checker: '设备员A', checkTime: '2026-07-23 15:00:00' },
      { project: '冷媒压力检测', standard: '0.3-0.8MPa', result: '正常', checker: '设备员A', checkTime: '2026-07-23 15:03:00' },
      { project: '称重精度校准', standard: '偏差≤±5g', result: '正常', checker: '设备员A', checkTime: '2026-07-23 15:06:00' },
      { project: '真空度检查', standard: '真空度≤10Pa', result: '正常', checker: '设备员A', checkTime: '2026-07-23 15:10:00' },
      { project: '安全阀校验', standard: '起跳压力正确', result: '正常', checker: '设备员A', checkTime: '2026-07-23 15:12:00' },
    ],
  },
  {
    id: 7, patrolNo: 'DEP202607007', equipCode: 'DJ011', equipName: '空压机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '运行状态检查', standard: '设备运行平稳无异常', result: '正常', checker: '设备员C', checkTime: '2026-07-22 10:00:00' },
      { project: '油位检查', standard: '油位在上下线之间', result: '正常', checker: '设备员C', checkTime: '2026-07-22 10:03:00' },
      { project: '气压检测', standard: '0.6-0.8MPa', result: '正常', checker: '设备员C', checkTime: '2026-07-22 10:06:00' },
      { project: '冷凝水排放', standard: '排放后无水流出', result: '正常', checker: '设备员C', checkTime: '2026-07-22 10:08:00' },
      { project: '滤芯状态检查', standard: '无堵塞、无破损', result: '正常', checker: '设备员C', checkTime: '2026-07-22 10:10:00' },
    ],
  },
  {
    id: 8, patrolNo: 'DEP202607008', equipCode: 'DJ001', equipName: '数控冲床1号', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '运行状态检查', standard: '设备运行平稳无异常', result: '正常', checker: '设备员A', checkTime: '2026-07-22 10:30:00' },
      { project: '异响检测', standard: '无异常敲击/摩擦声', result: '正常', checker: '设备员A', checkTime: '2026-07-22 10:33:00' },
      { project: '温度测量', standard: '轴承温度≤75℃', result: '正常', checker: '设备员A', checkTime: '2026-07-22 10:36:00' },
      { project: '振动检测', standard: '振动值≤4.5mm/s', result: '正常', checker: '设备员A', checkTime: '2026-07-22 10:38:00' },
      { project: '润滑检查', standard: '润滑油位正常、油质良好', result: '正常', checker: '设备员A', checkTime: '2026-07-22 10:40:00' },
    ],
  },
  {
    id: 9, patrolNo: 'DEP202607009', equipCode: 'DJ003', equipName: '液压折弯机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '液压系统压力检查', standard: '系统压力12-15MPa', result: '正常', checker: '设备员B', checkTime: '2026-07-22 11:00:00' },
      { project: '模具状态确认', standard: '模具无裂纹/磨损', result: '正常', checker: '设备员B', checkTime: '2026-07-22 11:03:00' },
      { project: '精度检测', standard: '折弯角度偏差≤±0.5°', result: '正常', checker: '设备员B', checkTime: '2026-07-22 11:05:00' },
      { project: '油温检查', standard: '油温≤60℃', result: '正常', checker: '设备员B', checkTime: '2026-07-22 11:08:00' },
      { project: '管路密封检查', standard: '无渗漏', result: '正常', checker: '设备员B', checkTime: '2026-07-22 11:10:00' },
    ],
  },
  {
    id: 10, patrolNo: 'DEP202607010', equipCode: 'DJ004', equipName: '激光切割机', patrolType: '定期巡检', status: '已完成',
    items: [
      { project: '光路系统清洁度检查', standard: '镜片无污渍、光路通畅', result: '正常', checker: '设备员A', checkTime: '2026-07-22 14:00:00' },
      { project: '冷却系统检查', standard: '冷却水温≤35℃', result: '正常', checker: '设备员A', checkTime: '2026-07-22 14:05:00' },
      { project: '气路压力检测', standard: '0.8-1.2MPa', result: '正常', checker: '设备员A', checkTime: '2026-07-22 14:08:00' },
      { project: '镜片状态确认', standard: '无烧损、无划痕', result: '正常', checker: '设备员A', checkTime: '2026-07-22 14:10:00' },
      { project: '排烟系统测试', standard: '排烟顺畅无堵塞', result: '正常', checker: '设备员A', checkTime: '2026-07-22 14:12:00' },
    ],
  },
]

/* ---- 设备保养 ---- */
export const mockEquipmentMaintenanceList = [
  {
    id: 1, maintenanceNo: 'BY202607001', equipCode: 'DJ001', equipName: '数控冲床1号', maintenanceType: '日常保养', status: '已保养',
    items: [
      { project: '设备表面清洁', standard: '无油污、无灰尘堆积', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:00:00' },
      { project: '导轨润滑', standard: '润滑脂充足、涂抹均匀', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:05:00' },
      { project: '螺栓紧固检查', standard: '无松动、力矩达标', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:10:00' },
      { project: '电气线路检查', standard: '线路无破损、接头无氧化', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:15:00' },
      { project: '安全防护检查', standard: '防护罩完好、急停有效', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:18:00' },
    ],
  },
  {
    id: 2, maintenanceNo: 'BY202607002', equipCode: 'DJ003', equipName: '液压折弯机', maintenanceType: '一级保养', status: '待保养',
    items: [
      { project: '液压油更换', standard: '油品型号正确、加注量达标', result: '正常', checker: '', checkTime: '' },
      { project: '滤芯清洗', standard: '滤芯无堵塞', result: '正常', checker: '', checkTime: '' },
      { project: '导轨调整', standard: '导轨间隙≤0.03mm', result: '正常', checker: '', checkTime: '' },
      { project: '精度校准', standard: '折弯角度偏差≤±0.5°', result: '正常', checker: '', checkTime: '' },
      { project: '管路紧固', standard: '所有接头紧固无松动', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 3, maintenanceNo: 'BY202607003', equipCode: 'DJ004', equipName: '激光切割机', maintenanceType: '日常保养', status: '已保养',
    items: [
      { project: '镜片清洁', standard: '镜片无尘无油污', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:00:00' },
      { project: '冷却水更换', standard: '水质清澈、水位正常', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:05:00' },
      { project: '气路滤芯检查', standard: '滤芯无堵塞、无破损', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:08:00' },
      { project: '导轨清洁', standard: '导轨面无切屑、润滑良好', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:12:00' },
      { project: '排烟滤网清洗', standard: '滤网无堵塞', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:15:00' },
    ],
  },
  {
    id: 4, maintenanceNo: 'BY202607004', equipCode: 'DJ006', equipName: '喷涂线1号', maintenanceType: '二级保养', status: '待保养',
    items: [
      { project: '喷嘴更换', standard: '新喷嘴型号匹配、雾化测试合格', result: '正常', checker: '', checkTime: '' },
      { project: '供粉系统清洗', standard: '管道无积粉', result: '正常', checker: '', checkTime: '' },
      { project: '回收系统检查', standard: '回收效率≥95%', result: '正常', checker: '', checkTime: '' },
      { project: '输送链润滑', standard: '润滑良好无异响', result: '正常', checker: '', checkTime: '' },
      { project: '电气系统检修', standard: '线路无老化、接触良好', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 5, maintenanceNo: 'BY202607005', equipCode: 'DJ007', equipName: '搪瓷炉1号', maintenanceType: '日常保养', status: '已保养',
    items: [
      { project: '炉膛清洁', standard: '炉膛内无积灰', result: '正常', checker: '设备员C', checkTime: '2026-07-23 16:00:00' },
      { project: '炉门密封条检查', standard: '密封条完好无破损', result: '正常', checker: '设备员C', checkTime: '2026-07-23 16:05:00' },
      { project: '排风管道清理', standard: '管道无积灰堵塞', result: '正常', checker: '设备员C', checkTime: '2026-07-23 16:10:00' },
      { project: '温控探头校准', standard: '示值偏差≤±2℃', result: '正常', checker: '设备员C', checkTime: '2026-07-23 16:15:00' },
      { project: '保温层检查', standard: '保温层无脱落', result: '正常', checker: '设备员C', checkTime: '2026-07-23 16:18:00' },
    ],
  },
  {
    id: 6, maintenanceNo: 'BY202607006', equipCode: 'DJ008', equipName: '冷媒充注机', maintenanceType: '一级保养', status: '待保养',
    items: [
      { project: '管路清洗', standard: '管路内无残渣', result: '正常', checker: '', checkTime: '' },
      { project: '过滤器更换', standard: '新过滤器型号匹配', result: '正常', checker: '', checkTime: '' },
      { project: '称重传感器校准', standard: '偏差≤±2g', result: '正常', checker: '', checkTime: '' },
      { project: '真空泵油更换', standard: '油位在标尺内', result: '正常', checker: '', checkTime: '' },
      { project: '安全阀测试', standard: '起跳压力正确', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 7, maintenanceNo: 'BY202607007', equipCode: 'DJ010', equipName: '打包机1号', maintenanceType: '日常保养', status: '已保养',
    items: [
      { project: '切刀清洁调整', standard: '刀口锋利、间隙正确', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:00:00' },
      { project: '加热片检查', standard: '加热均匀、温度达标', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:05:00' },
      { project: '打包带通道清理', standard: '通道无残带堵塞', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:08:00' },
      { project: '送带轮润滑', standard: '转动灵活无异响', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:12:00' },
      { project: '安全防护检查', standard: '防护罩完好', result: '正常', checker: '设备员A', checkTime: '2026-07-23 16:15:00' },
    ],
  },
  {
    id: 8, maintenanceNo: 'BY202607008', equipCode: 'DJ011', equipName: '空压机', maintenanceType: '二级保养', status: '待保养',
    items: [
      { project: '主机轴承更换', standard: '新轴承型号规格正确', result: '正常', checker: '', checkTime: '' },
      { project: '冷却器清洗', standard: '散热片无堵塞', result: '正常', checker: '', checkTime: '' },
      { project: '阀组检修', standard: '阀片无磨损、密封良好', result: '正常', checker: '', checkTime: '' },
      { project: '安全阀校验', standard: '起跳压力≤0.9MPa', result: '正常', checker: '', checkTime: '' },
      { project: '电气系统检测', standard: '绝缘电阻≥1MΩ', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 9, maintenanceNo: 'BY202607009', equipCode: 'DJ001', equipName: '数控冲床1号', maintenanceType: '一级保养', status: '已保养',
    items: [
      { project: '冲头研磨', standard: '刃口锋利、无崩刃', result: '正常', checker: '设备员A', checkTime: '2026-07-20 16:00:00' },
      { project: '导轨精度调整', standard: '间隙≤0.02mm', result: '正常', checker: '设备员A', checkTime: '2026-07-20 16:10:00' },
      { project: '润滑系统清洗', standard: '油路通畅无堵塞', result: '正常', checker: '设备员A', checkTime: '2026-07-20 16:20:00' },
      { project: '电气柜除尘', standard: '柜内无灰尘', result: '正常', checker: '设备员A', checkTime: '2026-07-20 16:30:00' },
      { project: '液压系统检查', standard: '油压正常、无渗漏', result: '正常', checker: '设备员A', checkTime: '2026-07-20 16:35:00' },
    ],
  },
  {
    id: 10, maintenanceNo: 'BY202607010', equipCode: 'DJ003', equipName: '液压折弯机', maintenanceType: '日常保养', status: '已保养',
    items: [
      { project: '设备表面清洁', standard: '无油污、无灰尘堆积', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:00:00' },
      { project: '导轨润滑', standard: '润滑脂充足', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:05:00' },
      { project: '液压油位检查', standard: '油位在标尺上下线之间', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:08:00' },
      { project: '模具状态检查', standard: '模具无裂纹、无磨损', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:12:00' },
      { project: '安全装置测试', standard: '急停/光幕灵敏有效', result: '正常', checker: '设备员B', checkTime: '2026-07-23 16:15:00' },
    ],
  },
]

/* ---- 设备维修工单 ---- */
export const mockEquipmentRepairList = [
  { id: 1, repairNo: 'WX202607001', equipCode: 'DJ003', equipName: '液压折弯机', faultDesc: '液压系统油压不足，折弯无力', reportBy: '操作员C', reportTime: '2026-07-23 09:10:00', priority: '紧急', status: '已完成', repairBy: '维修员A', repairResult: '更换液压泵密封件并补充液压油', finishTime: '2026-07-23 15:30:00' },
  { id: 2, repairNo: 'WX202607002', equipCode: 'DJ005', equipName: '点焊机1号', faultDesc: '焊接电流不稳定，飞溅大', reportBy: '操作员D', reportTime: '2026-07-24 10:00:00', priority: '一般', status: '维修中', repairBy: '维修员B', repairResult: '', finishTime: '' },
  { id: 3, repairNo: 'WX202607003', equipCode: 'DJ001', equipName: '数控冲床1号', faultDesc: '冲压时有异响，疑似导轨磨损', reportBy: '操作员A', reportTime: '2026-07-25 08:30:00', priority: '一般', status: '待维修', repairBy: '', repairResult: '', finishTime: '' },
]

/* ---- 备件管理 ---- */
export const mockSparePartsList = [
  { id: 1, code: 'SP001', name: '冲床模具-内框', spec: 'MJ-NK-001', equipName: '数控冲床1号', stock: 5, safeStock: 2, status: '正常', remark: '' },
  { id: 2, code: 'SP002', name: '冲床模具-外壳', spec: 'MJ-WK-001', equipName: '数控冲床2号', stock: 3, safeStock: 2, status: '正常', remark: '' },
  { id: 3, code: 'SP003', name: '折弯模具-端盖', spec: 'MJ-DG-001', equipName: '液压折弯机', stock: 2, safeStock: 2, status: '正常', remark: '' },
  { id: 4, code: 'SP004', name: '焊接电极头', spec: 'DJ-001', equipName: '点焊机1号', stock: 20, safeStock: 10, status: '正常', remark: '' },
  { id: 5, code: 'SP005', name: '喷涂喷嘴', spec: 'PZ-001', equipName: '喷涂线1号', stock: 8, safeStock: 5, status: '正常', remark: '' },
  { id: 6, code: 'SP006', name: '激光切割镜片', spec: 'JG-001', equipName: '激光切割机', stock: 1, safeStock: 2, status: '低库存', remark: '需紧急采购' },
  { id: 7, code: 'SP007', name: '冷媒充注阀', spec: 'FM-001', equipName: '冷媒充注机', stock: 6, safeStock: 3, status: '正常', remark: '' },
  { id: 8, code: 'SP008', name: '检漏仪传感器', spec: 'CG-001', equipName: '检漏仪', stock: 0, safeStock: 1, status: '缺货', remark: '已申请采购' },
  { id: 9, code: 'SP009', name: '空压机滤芯', spec: 'LV-001', equipName: '空压机', stock: 4, safeStock: 2, status: '正常', remark: '' },
  { id: 10, code: 'SP010', name: '打包带', spec: 'DB-001', equipName: '打包机1号', stock: 50, safeStock: 20, status: '正常', remark: '' },
]

/* ==================== 库存管理 ==================== */

/* ---- 库存列表 ---- */
export const mockInventoryList = [
  { id: 1, materialNo: '330000168', materialName: '内框左盖组件', category: '冲压件', spec: 'DS80A2.0102', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110001-001', stock: 500, safeStock: 200, unit: '件' },
  { id: 2, materialNo: '330000025', materialName: '外壳筒身', category: '钣金件', spec: 'PL20257K', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110002-001', stock: 120, safeStock: 300, unit: '件' },
  { id: 3, materialNo: '302202135', materialName: '内胆组件', category: '冲压件', spec: '已搪瓷 1.8×412', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110004-001', stock: 80, safeStock: 150, unit: '件' },
  { id: 4, materialNo: '302303014000013', materialName: '组合端盖', category: '冲压件', spec: '白色PP磨砂面', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110005-001', stock: 350, safeStock: 200, unit: '件' },
  { id: 5, materialNo: '0032001005000005', materialName: '热泵热水机', category: '成品', spec: 'KR16/250DN5W-D8', warehouse: '成品仓', location: 'F001', batchNo: 'BAT202607001', stock: 25, safeStock: 10, unit: '台' },
  { id: 6, materialNo: '124210028X01', materialName: '控制器主板', category: '电子件', spec: 'V2.3', warehouse: '原材料仓', location: 'L00005', batchNo: 'BAT202607003', stock: 60, safeStock: 100, unit: '块' },
  { id: 7, materialNo: '330000026', materialName: '外壳筒身(80L)', category: '钣金件', spec: 'HC23426 80L', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110011-001', stock: 200, safeStock: 100, unit: '件' },
  { id: 8, materialNo: '330000024', materialName: '外壳筒身(60L)', category: '钣金件', spec: 'HC23426 60L', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110012-001', stock: 30, safeStock: 100, unit: '件' },
  { id: 9, materialNo: '302202136', materialName: '内胆组件(460)', category: '冲压件', spec: '已搪瓷 1.8×460', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110008-001', stock: 150, safeStock: 100, unit: '件' },
  { id: 10, materialNo: '302303014000014', materialName: '组合端盖(黑色)', category: '冲压件', spec: '黑色PP磨砂面', warehouse: '半成品仓', location: 'L99999', batchNo: 'WO2025110010-001', stock: 400, safeStock: 200, unit: '件' },
  { id: 11, materialNo: '0032004004000004', materialName: '热泵户式采暖(8KW)', category: '成品', spec: 'R290 8KW', warehouse: '成品仓', location: 'F002', batchNo: 'BAT202607004', stock: 15, safeStock: 5, unit: '台' },
  { id: 12, materialNo: 'SP000001', materialName: '润滑油', category: '辅料', spec: '46#液压油 18L', warehouse: '辅料仓', location: 'L00003', batchNo: 'BAT202607002', stock: 8, safeStock: 5, unit: '桶' },
]

/* ---- 库存日志 ---- */
export const mockInventoryLogList = [
  { id: 1, createTime: '2026-07-23 08:00:00', docNo: 'IN20260723001', bizType: '完工入库', materialNo: '330000168', materialName: '内框左盖组件', warehouse: '半成品仓', qty: 176, balance: 500, orderNo: 'WO2025110001', operator: '张三' },
  { id: 2, createTime: '2026-07-23 08:15:00', docNo: 'OUT20260723001', bizType: '完工倒冲', materialNo: '330000025', materialName: '外壳筒身', warehouse: '半成品仓', qty: -50, balance: 120, orderNo: 'ASWO202606001', operator: '李四' },
  { id: 3, createTime: '2026-07-23 09:00:00', docNo: 'IN20260723002', bizType: '完工入库', materialNo: '0032001005000005', materialName: '热泵热水机', warehouse: '成品仓', qty: 25, balance: 25, orderNo: 'ASWO202606001', operator: '王五' },
  { id: 4, createTime: '2026-07-23 09:30:00', docNo: 'OUT20260723002', bizType: '完工倒冲', materialNo: '302202135', materialName: '内胆组件', warehouse: '半成品仓', qty: -30, balance: 80, orderNo: 'ASWO202606003', operator: '李四' },
  { id: 5, createTime: '2026-07-23 10:00:00', docNo: 'IN20260723003', bizType: '完工入库', materialNo: '330000168', materialName: '内框左盖组件', warehouse: '半成品仓', qty: 150, balance: 650, orderNo: 'WO2025110006', operator: '张三' },
  { id: 6, createTime: '2026-07-23 10:30:00', docNo: 'OUT20260723003', bizType: '完工倒冲', materialNo: '124210028X01', materialName: '控制器主板', warehouse: '原材料仓', qty: -40, balance: 60, orderNo: 'ASWO202606002', operator: '赵六' },
  { id: 7, createTime: '2026-07-23 11:00:00', docNo: 'IN20260723004', bizType: '完工入库', materialNo: '0032004004000004', materialName: '热泵户式采暖(8KW)', warehouse: '成品仓', qty: 15, balance: 15, orderNo: 'ASWO202606004', operator: '王五' },
  { id: 8, createTime: '2026-07-23 13:00:00', docNo: 'PUR20260723001', bizType: '采购入库', materialNo: '124210028X01', materialName: '控制器主板', warehouse: '原材料仓', qty: 100, balance: 160, orderNo: '', operator: '孙七' },
  { id: 9, createTime: '2026-07-23 14:00:00', docNo: 'ADJ20260723001', bizType: '盘点调整', materialNo: '330000024', materialName: '外壳筒身(60L)', warehouse: '半成品仓', qty: -5, balance: 30, orderNo: '', operator: 'admin' },
  { id: 10, createTime: '2026-07-23 15:00:00', docNo: 'OUT20260723004', bizType: '销售出库', materialNo: '0032001005000005', materialName: '热泵热水机', warehouse: '成品仓', qty: -10, balance: 15, orderNo: '', operator: '周八' },
]

/* ---- 库位管理 ---- */
export const mockLocationList = [
  { id: 1, code: 'L99999', name: '半成品默认库位', type: '半成品库位', warehouse: '半成品仓', capacity: 99999, status: '启用' },
  { id: 2, code: 'L00001', name: '原材料主库位', type: '原材料库位', warehouse: '原材料仓', capacity: 5000, status: '启用' },
  { id: 3, code: 'L00002', name: '原材料副库位', type: '原材料库位', warehouse: '原材料仓', capacity: 3000, status: '启用' },
  { id: 4, code: 'L00003', name: '辅料库位A', type: '辅料库位', warehouse: '辅料仓', capacity: 2000, status: '启用' },
  { id: 5, code: 'L00004', name: '辅料库位B', type: '辅料库位', warehouse: '辅料仓', capacity: 2000, status: '启用' },
  { id: 6, code: 'L00005', name: '电子料库位', type: '原材料库位', warehouse: '原材料仓', capacity: 1000, status: '启用' },
  { id: 7, code: 'L00006', name: '五金件库位', type: '原材料库位', warehouse: '原材料仓', capacity: 2000, status: '启用' },
  { id: 8, code: 'L00007', name: '包材库位', type: '辅料库位', warehouse: '辅料仓', capacity: 3000, status: '启用' },
  { id: 9, code: 'L00008', name: '化学品库位', type: '辅料库位', warehouse: '辅料仓', capacity: 500, status: '启用' },
  { id: 10, code: 'L00009', name: '线边库位', type: '原材料库位', warehouse: '原材料仓', capacity: 500, status: '启用' },
]

/* ---- 生产领料单 ---- */
export const mockIssueOrderList = [
  { id: 1, docNo: 'ISS20260723001', orderNo: 'PPWO202607001', materialNo: '330000168', materialName: '内框左盖组件', warehouse: '半成品仓', qty: 200, issueTime: '2026-07-23 08:00:00', receiver: '操作员A', status: '已领料' },
  { id: 2, docNo: 'ISS20260723002', orderNo: 'PPWO202607002', materialNo: '330000025', materialName: '外壳筒身', warehouse: '半成品仓', qty: 60, issueTime: '2026-07-23 08:15:00', receiver: '操作员B', status: '已领料' },
  { id: 3, docNo: 'ISS20260724001', orderNo: 'ASWO202607001', materialNo: '124210028X01', materialName: '控制器主板', warehouse: '原材料仓', qty: 30, issueTime: '', receiver: '', status: '待领料' },
]

/* ---- 完工入库单 ---- */
export const mockReceiptOrderList = [
  { id: 1, docNo: 'RCP20260723001', orderNo: 'PPWO202607001', materialNo: '330000168', materialName: '内框左盖组件', warehouse: '半成品仓', qty: 176, receiptTime: '2026-07-23 16:00:00', inspector: '质检员A', status: '已入库' },
  { id: 2, docNo: 'RCP20260723002', orderNo: 'ASWO202606001', materialNo: '0032001005000005', materialName: '热泵热水机(KR16/250DN5W-D8)', warehouse: '成品仓', qty: 25, receiptTime: '2026-07-23 17:00:00', inspector: '质检员B', status: '已入库' },
  { id: 3, docNo: 'RCP20260724001', orderNo: 'PPWO202607002', materialNo: '330000025', materialName: '外壳筒身', warehouse: '半成品仓', qty: 55, receiptTime: '', inspector: '', status: '待入库' },
]

/* ---- 库存盘点单 ---- */
export const mockCheckOrderList = [
  { id: 1, docNo: 'CHK202607001', warehouse: '半成品仓', checkTime: '2026-07-23 08:00:00', checker: '盘点员A', status: '已完成', diffCount: 2 },
  { id: 2, docNo: 'CHK202607002', warehouse: '原材料仓', checkTime: '2026-07-23 14:00:00', checker: '盘点员B', status: '已完成', diffCount: 0 },
]

/* ---- 库存调拨单 ---- */
export const mockTransferOrderList = [
  { id: 1, docNo: 'TRF20260723001', materialNo: '330000168', materialName: '内框左盖组件', qty: 100, fromWarehouse: '半成品仓', toWarehouse: '线边仓', transferTime: '2026-07-23 10:00:00', operator: '仓管员A', status: '已完成' },
  { id: 2, docNo: 'TRF20260724001', materialNo: '330000025', materialName: '外壳筒身', qty: 50, fromWarehouse: '半成品仓', toWarehouse: '线边仓', transferTime: '', operator: '', status: '待调拨' },
]

/* ---- 采购入库单 ---- */
export const mockPurchaseOrderList = [
  { id: 1, docNo: 'PO20260723001', deliveryNo: 'DEL202607001', supplier: '佛山五金制品有限公司', warehouse: '原材料仓', planTime: '2026-07-23 08:00:00', status: '已入库', createTime: '2026-07-23 08:00:00',
    items: [{ rowNo: 1, materialNo: '330000168', materialName: '内框左盖组件', spec: 'DS80A2.0102', drawNo: 'DW-001', planQty: 2000, actualQty: 2000, batchNo: 'BAT202607001', receiver: '张三', receiveTime: '2026-07-23 08:30:00' }] },
  { id: 2, docNo: 'PO20260723002', deliveryNo: 'DEL202607002', supplier: '东莞精密零件厂', warehouse: '原材料仓', planTime: '2026-07-23 10:00:00', status: '待入库', createTime: '2026-07-23 10:00:00',
    items: [{ rowNo: 1, materialNo: '302202135', materialName: '内胆组件', spec: '已搪瓷', drawNo: 'DW-002', planQty: 500, actualQty: 0, batchNo: '', receiver: '', receiveTime: '' }] },
  { id: 3, docNo: 'PO20260723003', deliveryNo: 'DEL202607003', supplier: '广州钢铁集团', warehouse: '辅料仓', planTime: '2026-07-22 14:00:00', status: '部分入库', createTime: '2026-07-22 14:00:00',
    items: [{ rowNo: 1, materialNo: 'SP000001', materialName: '润滑油', spec: '46#液压油 18L', drawNo: '', planQty: 20, actualQty: 10, batchNo: 'BAT202607002', receiver: '李四', receiveTime: '2026-07-22 15:00:00' }] },
  { id: 4, docNo: 'PO20260722001', deliveryNo: 'DEL202607004', supplier: '深圳电子科技有限公司', warehouse: '原材料仓', planTime: '2026-07-22 09:00:00', status: '已入库', createTime: '2026-07-22 09:00:00',
    items: [{ rowNo: 1, materialNo: '124210028X01', materialName: '控制器主板', spec: 'V2.3', drawNo: 'DW-003', planQty: 100, actualQty: 100, batchNo: 'BAT202607003', receiver: '王五', receiveTime: '2026-07-22 10:00:00' }] },
  { id: 5, docNo: 'PO20260722002', deliveryNo: 'DEL202607005', supplier: '佛山五金制品有限公司', warehouse: '原材料仓', planTime: '2026-07-22 11:00:00', status: '已入库', createTime: '2026-07-22 11:00:00',
    items: [{ rowNo: 1, materialNo: '330000025', materialName: '外壳筒身', spec: 'PL20257K', drawNo: 'DW-004', planQty: 800, actualQty: 800, batchNo: 'BAT202607004', receiver: '赵六', receiveTime: '2026-07-22 12:00:00' }] },
  { id: 6, docNo: 'PO20260721001', deliveryNo: 'DEL202607006', supplier: '东莞精密零件厂', warehouse: '原材料仓', planTime: '2026-07-21 08:00:00', status: '已入库', createTime: '2026-07-21 08:00:00',
    items: [{ rowNo: 1, materialNo: '302303014000013', materialName: '组合端盖', spec: '白色PP磨砂面', drawNo: 'DW-005', planQty: 3000, actualQty: 3000, batchNo: 'BAT202607005', receiver: '孙七', receiveTime: '2026-07-21 09:30:00' }] },
  { id: 7, docNo: 'PO20260721002', deliveryNo: 'DEL202607007', supplier: '广州化工有限公司', warehouse: '辅料仓', planTime: '2026-07-21 10:00:00', status: '部分入库', createTime: '2026-07-21 10:00:00',
    items: [{ rowNo: 1, materialNo: 'SP000002', materialName: '脱脂剂', spec: '工业级 25L', drawNo: '', planQty: 30, actualQty: 15, batchNo: 'BAT202607006', receiver: '周八', receiveTime: '2026-07-21 11:00:00' }] },
  { id: 8, docNo: 'PO20260720001', deliveryNo: 'DEL202607008', supplier: '佛山五金制品有限公司', warehouse: '原材料仓', planTime: '2026-07-20 09:00:00', status: '已入库', createTime: '2026-07-20 09:00:00',
    items: [{ rowNo: 1, materialNo: '330000026', materialName: '外壳筒身(80L)', spec: 'HC23426 80L', drawNo: 'DW-006', planQty: 500, actualQty: 500, batchNo: 'BAT202607007', receiver: '张三', receiveTime: '2026-07-20 10:00:00' }] },
  { id: 9, docNo: 'PO20260720002', deliveryNo: 'DEL202607009', supplier: '深圳电子科技有限公司', warehouse: '原材料仓', planTime: '2026-07-20 14:00:00', status: '待入库', createTime: '2026-07-20 14:00:00',
    items: [{ rowNo: 1, materialNo: '124210028X01', materialName: '控制器主板', spec: 'V2.3', drawNo: 'DW-003', planQty: 200, actualQty: 0, batchNo: '', receiver: '', receiveTime: '' }] },
  { id: 10, docNo: 'PO20260719001', deliveryNo: 'DEL202607010', supplier: '东莞精密零件厂', warehouse: '原材料仓', planTime: '2026-07-19 08:00:00', status: '已入库', createTime: '2026-07-19 08:00:00',
    items: [{ rowNo: 1, materialNo: '302202136', materialName: '内胆组件(460)', spec: '已搪瓷 1.8×460', drawNo: 'DW-007', planQty: 600, actualQty: 600, batchNo: 'BAT202607008', receiver: '李四', receiveTime: '2026-07-19 09:30:00' }] },
]

/* ==================== 基础数据 ==================== */

/* ---- 物料管理 ---- */
export const mockMaterialList = [
  { id: 1, code: '330000168', name: '内框左盖组件', spec: 'DS80A2.0102 18×946C', category: '钣金件', type: '半成品', unit: '件', safeStock: 200, maxStock: 2000, stdTime: 0.5, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 2, code: '330000025', name: '外壳筒身', spec: 'PL20257K', category: '钣金件', type: '半成品', unit: '件', safeStock: 300, maxStock: 2000, stdTime: 0.3, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 3, code: '302202135', name: '内胆组件', spec: '已搪瓷 1.8×412×1280', category: '冲压件', type: '半成品', unit: '件', safeStock: 150, maxStock: 1500, stdTime: 0.8, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 4, code: '302303014000013', name: '组合端盖', spec: '白色PP磨砂面', category: '冲压件', type: '半成品', unit: '件', safeStock: 200, maxStock: 3000, stdTime: 0.2, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 5, code: '0032001005000005', name: '热泵热水机(KR16/250DN5W-D8)', spec: 'KR16/250DN5W-D8', category: '成品', type: '成品', unit: '台', safeStock: 10, maxStock: 100, stdTime: 2.0, createTime: '2026-06-01 08:00:00', status: '启用', remark: '' },
  { id: 6, code: '124210028X01', name: '控制器主板', spec: 'V2.3', category: '电子件', type: '原材料', unit: '块', safeStock: 100, maxStock: 500, stdTime: 0, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 7, code: '330000026', name: '外壳筒身(80L)', spec: 'HC23426 80L', category: '钣金件', type: '半成品', unit: '件', safeStock: 100, maxStock: 1000, stdTime: 0.3, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 8, code: '330000024', name: '外壳筒身(60L)', spec: 'HC23426 60L', category: '钣金件', type: '半成品', unit: '件', safeStock: 100, maxStock: 1000, stdTime: 0.3, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 9, code: '302202136', name: '内胆组件(460)', spec: '已搪瓷 1.8×460×1300', category: '冲压件', type: '半成品', unit: '件', safeStock: 100, maxStock: 1000, stdTime: 0.8, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 10, code: '302303014000014', name: '组合端盖(黑色)', spec: '黑色PP磨砂面', category: '冲压件', type: '半成品', unit: '件', safeStock: 200, maxStock: 2000, stdTime: 0.2, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
  { id: 11, code: '0032004004000004', name: '热泵户式采暖(8KW)', spec: 'R290 8KW', category: '成品', type: '成品', unit: '台', safeStock: 5, maxStock: 50, stdTime: 2.5, createTime: '2026-06-01 08:00:00', status: '启用', remark: '' },
  { id: 12, code: 'SP000001', name: '润滑油', spec: '46#液压油 18L', category: '辅料', type: '辅料', unit: '桶', safeStock: 5, maxStock: 50, stdTime: 0, createTime: '2025-11-01 08:00:00', status: '启用', remark: '' },
]

/* ---- 基础设备管理 ---- */
export const mockBasicEquipmentList = [
  { id: 1, code: 'DJ001', name: '数控冲床1号', model: 'JH21-250', type: '冲压设备', workshop: '钣金车间', manufacturer: '济南压力机厂', status: '启用', remark: '' },
  { id: 2, code: 'DJ002', name: '数控冲床2号', model: 'JH21-160', type: '冲压设备', workshop: '钣金车间', manufacturer: '济南压力机厂', status: '启用', remark: '' },
  { id: 3, code: 'DJ003', name: '液压折弯机', model: 'WC67Y-200', type: '折弯设备', workshop: '钣金车间', manufacturer: '南京金方圆', status: '启用', remark: '' },
  { id: 4, code: 'DJ004', name: '激光切割机', model: 'GLS-3015', type: '切割设备', workshop: '钣金车间', manufacturer: '大族激光', status: '启用', remark: '' },
  { id: 5, code: 'DJ005', name: '点焊机1号', model: 'DN-100', type: '焊接设备', workshop: '钣金车间', manufacturer: '上海梅达', status: '启用', remark: '' },
  { id: 6, code: 'DJ006', name: '喷涂线1号', model: 'PT-500', type: '喷涂设备', workshop: '钣金车间', manufacturer: '东莞涂装', status: '启用', remark: '' },
  { id: 7, code: 'DJ007', name: '搪瓷炉1号', model: 'TL-800', type: '搪瓷设备', workshop: '钣金车间', manufacturer: '佛山搪瓷设备', status: '启用', remark: '' },
  { id: 8, code: 'DJ008', name: '冷媒充注机', model: 'RF-200', type: '充注设备', workshop: '总装车间', manufacturer: '珠海冷媒', status: '启用', remark: '' },
  { id: 9, code: 'DJ009', name: '检漏仪', model: 'LD-500', type: '检测设备', workshop: '总装车间', manufacturer: '成都检漏', status: '启用', remark: '' },
  { id: 10, code: 'DJ010', name: '打包机1号', model: 'PK-100', type: '包装设备', workshop: '总装车间', manufacturer: '苏州包装', status: '启用', remark: '' },
  { id: 11, code: 'DJ011', name: '空压机', model: 'GA-37', type: '辅助设备', workshop: '钣金车间', manufacturer: '阿特拉斯', status: '启用', remark: '' },
  { id: 12, code: 'DJ012', name: '数控冲床3号', model: 'JH21-110', type: '冲压设备', workshop: '钣金车间', manufacturer: '济南压力机厂', status: '启用', remark: '' },
]

/* ---- 物料分类 ---- */
export const mockMaterialCategoryList = [
  { id: 1, code: 'CAT001', name: '冲压件', parentCode: '', description: '冲压加工零部件', status: '启用', remark: '' },
  { id: 2, code: 'CAT002', name: '钣金件', parentCode: '', description: '钣金加工零部件', status: '启用', remark: '' },
  { id: 3, code: 'CAT003', name: '电子件', parentCode: '', description: '电子元器件及控制器', status: '启用', remark: '' },
  { id: 4, code: 'CAT004', name: '换热部件', parentCode: '', description: '换热器、冷凝器等', status: '启用', remark: '' },
  { id: 5, code: 'CAT005', name: '阀部件', parentCode: '', description: '四通阀、膨胀阀等', status: '启用', remark: '' },
  { id: 6, code: 'CAT006', name: '成品', parentCode: '', description: '整机成品', status: '启用', remark: '' },
  { id: 7, code: 'CAT007', name: '半成品', parentCode: '', description: '前工序加工半成品', status: '启用', remark: '' },
  { id: 8, code: 'CAT008', name: '辅料', parentCode: '', description: '润滑油、脱脂剂等辅助材料', status: '启用', remark: '' },
  { id: 9, code: 'CAT009', name: '包材', parentCode: '', description: '包装材料', status: '启用', remark: '' },
  { id: 10, code: 'CAT010', name: '原材料', parentCode: '', description: '钢板、铜管等原材料', status: '启用', remark: '' },
]

/* ---- 检验标准 ---- */
export const mockInspectionStandardList = [
  { id: 1, standardNo: 'IST001', categoryNo: 'CAT002', categoryName: '钣金件', standardName: '钣金件首检标准', inspectionType: '首检', checkMode: 'quantitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '尺寸长度', mode: 'quantitative', unit: 'mm', target: 946, min: 944, max: 948 },
    { name: '喷涂厚度', mode: 'quantitative', unit: 'μm', target: 60, min: 50, max: 70 },
  ], status: '启用', remark: '' },
  { id: 2, standardNo: 'IST002', categoryNo: 'CAT002', categoryName: '钣金件', standardName: '钣金件巡检标准', inspectionType: '巡检', checkMode: 'quantitative', checkItems: [
    { name: '焊接质量', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '折弯角度', mode: 'quantitative', unit: '°', target: 90, min: 89.5, max: 90.5 },
    { name: '毛刺高度', mode: 'quantitative', unit: 'mm', target: 0.1, min: null, max: 0.3 },
  ], status: '启用', remark: '' },
  { id: 3, standardNo: 'IST003', categoryNo: 'CAT003', categoryName: '电子件', standardName: '控制器主板OQC标准', inspectionType: 'OQC成品检', checkMode: 'quantitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '通讯测试', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '工作电压', mode: 'quantitative', unit: 'V', target: 24, min: 22, max: 26 },
  ], status: '启用', remark: '' },
  { id: 4, standardNo: 'IST004', categoryNo: 'CAT006', categoryName: '成品', standardName: '热泵热水机OQC标准', inspectionType: 'OQC成品检', checkMode: 'quantitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '额定制热量', mode: 'quantitative', unit: 'kW', target: 16, min: 15.2, max: 16.8 },
    { name: 'COP', mode: 'quantitative', unit: '', target: 4.0, min: 3.8, max: null },
    { name: '噪音', mode: 'quantitative', unit: 'dB(A)', target: 50, min: null, max: 52 },
    { name: '电气安全', mode: 'qualitative', unit: '', target: null, min: null, max: null },
  ], status: '启用', remark: '' },
  { id: 5, standardNo: 'IST005', categoryNo: 'CAT006', categoryName: '成品', standardName: '热泵户式采暖OQC标准', inspectionType: 'OQC成品检', checkMode: 'quantitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '额定制热量', mode: 'quantitative', unit: 'kW', target: 8, min: 7.6, max: 8.4 },
    { name: 'COP', mode: 'quantitative', unit: '', target: 4.2, min: 4.0, max: null },
    { name: '噪音', mode: 'quantitative', unit: 'dB(A)', target: 48, min: null, max: 50 },
  ], status: '启用', remark: '' },
  { id: 6, standardNo: 'IST006', categoryNo: 'CAT004', categoryName: '换热部件', standardName: '换热器末检标准', inspectionType: '末检', checkMode: 'quantitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '耐压测试', mode: 'quantitative', unit: 'MPa', target: 3.0, min: 2.5, max: null },
    { name: '泄漏率', mode: 'quantitative', unit: 'ml/min', target: 0, min: null, max: 0.5 },
  ], status: '启用', remark: '' },
  { id: 7, standardNo: 'IST007', categoryNo: 'CAT007', categoryName: '半成品', standardName: '内胆组件首检标准', inspectionType: '首检', checkMode: 'quantitative', checkItems: [
    { name: '搪瓷厚度', mode: 'quantitative', unit: 'mm', target: 0.4, min: 0.3, max: 0.5 },
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '尺寸精度', mode: 'quantitative', unit: 'mm', target: 0, min: -0.5, max: 0.5 },
  ], status: '启用', remark: '' },
  { id: 8, standardNo: 'IST008', categoryNo: 'CAT008', categoryName: '辅料', standardName: '润滑油来料检验标准', inspectionType: '首检', checkMode: 'qualitative', checkItems: [
    { name: '外观', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '粘度', mode: 'qualitative', unit: '', target: null, min: null, max: null },
    { name: '包装完整性', mode: 'qualitative', unit: '', target: null, min: null, max: null },
  ], status: '启用', remark: '' },
]

/* ---- 抽样规则 ---- */
export const mockSamplingRuleList = [
  { id: 1, ruleNo: 'SR001', ruleName: '小批量全检', minQty: 1, maxQty: 50, sampleQty: 50, aql: 0, status: '启用', remark: '50件以下全检' },
  { id: 2, ruleNo: 'SR002', ruleName: '小批量抽检A', minQty: 51, maxQty: 200, sampleQty: 8, aql: 1.0, status: '启用', remark: '' },
  { id: 3, ruleNo: 'SR003', ruleName: '中批量抽检A', minQty: 201, maxQty: 500, sampleQty: 20, aql: 1.0, status: '启用', remark: '' },
  { id: 4, ruleNo: 'SR004', ruleName: '中批量抽检B', minQty: 501, maxQty: 1000, sampleQty: 50, aql: 0.65, status: '启用', remark: '' },
  { id: 5, ruleNo: 'SR005', ruleName: '大批量抽检', minQty: 1001, maxQty: 5000, sampleQty: 80, aql: 0.65, status: '启用', remark: '' },
  { id: 6, ruleNo: 'SR006', ruleName: '超大批量抽检', minQty: 5001, maxQty: 99999, sampleQty: 125, aql: 0.4, status: '启用', remark: '' },
]

/* ---- 设备点检配置 ---- */
export const mockEquipmentCheckConfigList = [
  { id: 1, configNo: 'ECC001', configName: '冲压设备日常点检', equipCategory: 'EC001', categoryName: '冲压设备', checkProject: '日常点检', checkStandard: '润滑油位,模具间隙,安全装置,气压', checkCycle: '1', status: '启用', remark: '' },
  { id: 2, configNo: 'ECC002', configName: '折弯设备日常点检', equipCategory: 'EC002', categoryName: '折弯设备', checkProject: '日常点检', checkStandard: '液压油位,模具状态,安全光栅', checkCycle: '1', status: '启用', remark: '' },
  { id: 3, configNo: 'ECC003', configName: '切割设备日常点检', equipCategory: 'EC003', categoryName: '切割设备', checkProject: '日常点检', checkStandard: '冷却水位,镜片清洁度,气体压力', checkCycle: '1', status: '启用', remark: '' },
  { id: 4, configNo: 'ECC004', configName: '焊接设备日常点检', equipCategory: 'EC004', categoryName: '焊接设备', checkProject: '日常点检', checkStandard: '电极头磨损,冷却水,气路', checkCycle: '1', status: '启用', remark: '' },
  { id: 5, configNo: 'ECC005', configName: '喷涂设备日常点检', equipCategory: 'EC005', categoryName: '喷涂设备', checkProject: '日常点检', checkStandard: '喷嘴状态,供粉系统,回收系统', checkCycle: '1', status: '启用', remark: '' },
  { id: 6, configNo: 'ECC006', configName: '搪瓷设备日常点检', equipCategory: 'EC006', categoryName: '搪瓷设备', checkProject: '日常点检', checkStandard: '温度曲线,炉门密封,排风系统', checkCycle: '1', status: '启用', remark: '' },
  { id: 7, configNo: 'ECC007', configName: '充注设备日常点检', equipCategory: 'EC007', categoryName: '充注设备', checkProject: '日常点检', checkStandard: '冷媒压力,称重精度,管路密封', checkCycle: '1', status: '启用', remark: '' },
  { id: 8, configNo: 'ECC008', configName: '检测设备日常点检', equipCategory: 'EC008', categoryName: '检测设备', checkProject: '日常点检', checkStandard: '灵敏度校准,探头清洁,气路', checkCycle: '1', status: '启用', remark: '' },
  { id: 9, configNo: 'ECC009', configName: '包装设备日常点检', equipCategory: 'EC009', categoryName: '包装设备', checkProject: '日常点检', checkStandard: '打包带余量,加热温度,捆扎力度', checkCycle: '1', status: '启用', remark: '' },
  { id: 10, configNo: 'ECC010', configName: '辅助设备日常点检', equipCategory: 'EC010', categoryName: '辅助设备', checkProject: '日常点检', checkStandard: '油位,气压,滤芯状态', checkCycle: '1', status: '启用', remark: '' },
]

/* ---- 设备巡检配置 ---- */
export const mockEquipmentPatrolConfigList = [
  { id: 1, configNo: 'EPC001', configName: '冲压设备巡检', equipCategory: 'EC001', categoryName: '冲压设备', patrolType: '定期巡检', patrolContent: '运行状态,异响,温度,振动', patrolCycle: '1', status: '启用', remark: '' },
  { id: 2, configNo: 'EPC002', configName: '折弯设备巡检', equipCategory: 'EC002', categoryName: '折弯设备', patrolType: '定期巡检', patrolContent: '液压系统,模具状态,精度', patrolCycle: '1', status: '启用', remark: '' },
  { id: 3, configNo: 'EPC003', configName: '切割设备巡检', equipCategory: 'EC003', categoryName: '切割设备', patrolType: '定期巡检', patrolContent: '光路系统,冷却系统,气路', patrolCycle: '1', status: '启用', remark: '' },
  { id: 4, configNo: 'EPC004', configName: '焊接设备巡检', equipCategory: 'EC004', categoryName: '焊接设备', patrolType: '定期巡检', patrolContent: '电极状态,冷却系统,接地', patrolCycle: '1', status: '启用', remark: '' },
  { id: 5, configNo: 'EPC005', configName: '喷涂设备巡检', equipCategory: 'EC005', categoryName: '喷涂设备', patrolType: '定期巡检', patrolContent: '喷嘴状态,供粉系统,通风', patrolCycle: '1', status: '启用', remark: '' },
  { id: 6, configNo: 'EPC006', configName: '搪瓷设备巡检', equipCategory: 'EC006', categoryName: '搪瓷设备', patrolType: '定期巡检', patrolContent: '炉温曲线,排风系统,安全装置', patrolCycle: '1', status: '启用', remark: '' },
  { id: 7, configNo: 'EPC007', configName: '充注设备巡检', equipCategory: 'EC007', categoryName: '充注设备', patrolType: '定期巡检', patrolContent: '管路密封,冷媒压力,称重精度', patrolCycle: '1', status: '启用', remark: '' },
  { id: 8, configNo: 'EPC008', configName: '检测设备巡检', equipCategory: 'EC008', categoryName: '检测设备', patrolType: '定期巡检', patrolContent: '灵敏度,校准状态,探头状态', patrolCycle: '1', status: '启用', remark: '' },
  { id: 9, configNo: 'EPC009', configName: '包装设备巡检', equipCategory: 'EC009', categoryName: '包装设备', patrolType: '定期巡检', patrolContent: '打包带余量,加热系统,捆扎质量', patrolCycle: '1', status: '启用', remark: '' },
  { id: 10, configNo: 'EPC010', configName: '辅助设备巡检', equipCategory: 'EC010', categoryName: '辅助设备', patrolType: '定期巡检', patrolContent: '运行状态,油位,气压', patrolCycle: '1', status: '启用', remark: '' },
]

/* ---- 设备维保定义 ---- */
export const mockEquipmentMaintenanceDefList = [
  { id: 1, defNo: 'EMD001', defName: '冲压设备日常保养', equipCategory: 'EC001', categoryName: '冲压设备', maintenanceType: '日常保养', maintenanceContent: '清洁,润滑,紧固', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 2, defNo: 'EMD002', defName: '冲压设备一级保养', equipCategory: 'EC001', categoryName: '冲压设备', maintenanceType: '一级保养', maintenanceContent: '清洗,润滑,调整,紧固', maintenanceCycle: '30', remindBefore: 3, status: '启用', remark: '' },
  { id: 3, defNo: 'EMD003', defName: '折弯设备日常保养', equipCategory: 'EC002', categoryName: '折弯设备', maintenanceType: '日常保养', maintenanceContent: '清洁,润滑,检查', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 4, defNo: 'EMD004', defName: '折弯设备一级保养', equipCategory: 'EC002', categoryName: '折弯设备', maintenanceType: '一级保养', maintenanceContent: '清洗,润滑,调整', maintenanceCycle: '30', remindBefore: 3, status: '启用', remark: '' },
  { id: 5, defNo: 'EMD005', defName: '切割设备日常保养', equipCategory: 'EC003', categoryName: '切割设备', maintenanceType: '日常保养', maintenanceContent: '清洁镜片,检查冷却水', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 6, defNo: 'EMD006', defName: '切割设备一级保养', equipCategory: 'EC003', categoryName: '切割设备', maintenanceType: '一级保养', maintenanceContent: '光路校准,冷却系统维护', maintenanceCycle: '30', remindBefore: 3, status: '启用', remark: '' },
  { id: 7, defNo: 'EMD007', defName: '焊接设备日常保养', equipCategory: 'EC004', categoryName: '焊接设备', maintenanceType: '日常保养', maintenanceContent: '清洁电极,检查冷却水', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 8, defNo: 'EMD008', defName: '喷涂设备日常保养', equipCategory: 'EC005', categoryName: '喷涂设备', maintenanceType: '日常保养', maintenanceContent: '清洁喷嘴,清理回收系统', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 9, defNo: 'EMD009', defName: '搪瓷设备日常保养', equipCategory: 'EC006', categoryName: '搪瓷设备', maintenanceType: '日常保养', maintenanceContent: '清洁炉膛,检查密封', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
  { id: 10, defNo: 'EMD010', defName: '充注设备日常保养', equipCategory: 'EC007', categoryName: '充注设备', maintenanceType: '日常保养', maintenanceContent: '检查管路,校准称重', maintenanceCycle: '1', remindBefore: 0, status: '启用', remark: '' },
]

/* ---- 周转箱定义 ---- */
export const mockTransportBoxList = [
  { id: 1, code: 'BOX001', name: '标准周转箱A', type: '标准箱', capacity: 100, material: 'PP塑料', size: '600×400×300mm', status: '启用', remark: '通用零部件转运' },
  { id: 2, code: 'BOX002', name: '标准周转箱B', type: '标准箱', capacity: 100, material: 'PP塑料', size: '600×400×300mm', status: '启用', remark: '通用零部件转运' },
  { id: 3, code: 'BOX003', name: '大件周转箱', type: '大件箱', capacity: 50, material: 'PP塑料', size: '800×600×400mm', status: '启用', remark: '大型钣金件转运' },
  { id: 4, code: 'BOX004', name: '电子料周转箱', type: '防静电箱', capacity: 200, material: '防静电PP', size: '400×300×200mm', status: '启用', remark: '电子元器件转运' },
  { id: 5, code: 'BOX005', name: '辅料周转箱', type: '标准箱', capacity: 80, material: 'PP塑料', size: '500×350×250mm', status: '启用', remark: '辅料转运' },
  { id: 6, code: 'BOX006', name: '成品周转箱', type: '大件箱', capacity: 30, material: 'PP塑料', size: '1000×800×500mm', status: '启用', remark: '成品转运' },
  { id: 7, code: 'BOX007', name: '半成品周转箱', type: '标准箱', capacity: 60, material: 'PP塑料', size: '600×400×350mm', status: '启用', remark: '半成品转运' },
  { id: 8, code: 'BOX008', name: '小件周转箱', type: '小件箱', capacity: 300, material: 'PP塑料', size: '300×200×150mm', status: '启用', remark: '小五金件转运' },
  { id: 9, code: 'BOX009', name: '化学品周转箱', type: '防腐箱', capacity: 40, material: 'HDPE', size: '500×400×300mm', status: '启用', remark: '化学品转运' },
  { id: 10, code: 'BOX010', name: '包材周转箱', type: '标准箱', capacity: 150, material: 'PP塑料', size: '700×500×400mm', status: '启用', remark: '包装材料转运' },
]

/* ---- BOM管理 ---- */
export const mockBomList = [
  {
    id: 1, bomNo: 'BOM001', productName: '热泵热水机(KR16/250DN5W-D8)', productNo: '0032001005000005',
    itemCount: 5, version: 'V1.0', status: '启用', remark: '',
    items: [
      { id: 101, materialNo: '124210029X02', materialName: '压缩机组件KR16', qty: 1 },
      { id: 102, materialNo: '124210030X03', materialName: '换热器组件KR16', qty: 1 },
      { id: 103, materialNo: '124210028X01', materialName: '控制器主板', qty: 1 },
      { id: 104, materialNo: '330000025', materialName: '外壳筒身', qty: 1 },
      { id: 105, materialNo: '302303014000013', materialName: '组合端盖', qty: 2 },
    ],
  },
  {
    id: 2, bomNo: 'BOM002', productName: '压缩机组件KR16', productNo: '124210029X02',
    itemCount: 3, version: 'V1.0', status: '启用', remark: '',
    items: [
      { id: 201, materialNo: '124210029X02-001', materialName: '涡旋压缩机KR16', qty: 1 },
      { id: 202, materialNo: '124210029X02-002', materialName: '压缩机底脚减振垫', qty: 4 },
      { id: 203, materialNo: '124210029X02-003', materialName: '排气管组件', qty: 1 },
    ],
  },
  {
    id: 3, bomNo: 'BOM003', productName: '换热器组件KR16', productNo: '124210030X03',
    itemCount: 4, version: 'V1.0', status: '启用', remark: '',
    items: [
      { id: 301, materialNo: '124210030X03-001', materialName: '壳管换热器主体', qty: 1 },
      { id: 302, materialNo: '124210030X03-002', materialName: '换热翅片', qty: 20 },
      { id: 303, materialNo: '124210030X03-003', materialName: '铜管弯头', qty: 8 },
      { id: 304, materialNo: '124210030X03-004', materialName: '制冷剂充注阀', qty: 1 },
    ],
  },
  {
    id: 4, bomNo: 'BOM004', productName: '热泵户式采暖(R290 12KW)', productNo: '0032004004000005',
    itemCount: 4, version: 'V1.0', status: '启用', remark: '',
    items: [
      { id: 401, materialNo: '124210031X04', materialName: '压缩机KR12', qty: 1 },
      { id: 402, materialNo: '302202135', materialName: '内胆组件', qty: 1 },
      { id: 403, materialNo: '330000025', materialName: '外壳筒身', qty: 1 },
      { id: 404, materialNo: '124210028X01', materialName: '控制器主板', qty: 1 },
    ],
  },
  {
    id: 5, bomNo: 'BOM005', productName: '内胆组件', productNo: '302202135',
    itemCount: 3, version: 'V1.0', status: '启用', remark: '',
    items: [
      { id: 501, materialNo: '302202135-001', materialName: '不锈钢内胆', qty: 1 },
      { id: 502, materialNo: '302202135-002', materialName: '镁棒阳极', qty: 1 },
      { id: 503, materialNo: '302202135-003', materialName: '保温发泡层', qty: 1 },
    ],
  },
  {
    id: 6, bomNo: 'BOM006', productName: '控制器主板', productNo: '124210028X01',
    itemCount: 3, version: 'V2.1', status: '启用', remark: '',
    items: [
      { id: 601, materialNo: '124210028X01-001', materialName: 'PCB电路板', qty: 1 },
      { id: 602, materialNo: '124210028X01-002', materialName: '主控芯片STM32', qty: 1 },
      { id: 603, materialNo: '124210028X01-003', materialName: 'LCD显示面板', qty: 1 },
    ],
  },
]

/* ---- 打印模板 ---- */
export const mockPrintTemplateList = [
  { id: 1, code: 'PT001', name: '总装成品标签模板', category: '总装成品模板', scene: '总装工单打印条码、成品追溯', status: '启用', remark: '60mm×40mm 不干胶标签' },
  { id: 2, code: 'PT002', name: '前工序流转卡模板', category: '前工序完工流转卡', scene: '前工序报工打印流转卡、随工单', status: '启用', remark: 'A5 卡片纸' },
]

/* ---- 员工档案 ---- */
export const mockEmployeeList = [
  { id: 1, empNo: 'E001', name: '张三', gender: '男', position: '冲压工', team: '冲压一组', workshop: '钣金车间', phone: '13900001001', entryDate: '2023-03-01', status: '在职' },
  { id: 2, empNo: 'E002', name: '李四', gender: '男', position: '折弯工', team: '折弯组', workshop: '钣金车间', phone: '13900001002', entryDate: '2023-05-12', status: '在职' },
  { id: 3, empNo: 'E003', name: '王五', gender: '男', position: '焊接工', team: '焊接组', workshop: '钣金车间', phone: '13900001003', entryDate: '2023-07-20', status: '在职' },
  { id: 4, empNo: 'E004', name: '赵六', gender: '男', position: '喷涂工', team: '喷涂组', workshop: '钣金车间', phone: '13900001004', entryDate: '2024-01-08', status: '在职' },
  { id: 5, empNo: 'E005', name: '孙七', gender: '男', position: '装配工', team: '总装一班', workshop: '总装车间', phone: '13900001005', entryDate: '2024-03-15', status: '在职' },
  { id: 6, empNo: 'E006', name: '周八', gender: '女', position: '质检员', team: 'IQC组', workshop: '质量部', phone: '13900001006', entryDate: '2022-09-01', status: '在职' },
  { id: 7, empNo: 'E007', name: '吴九', gender: '男', position: '设备维修工', team: '设备组', workshop: '设备部', phone: '13900001007', entryDate: '2022-11-11', status: '在职' },
]

/* ---- 量具管理 ---- */
export const mockGaugeList = [
  { id: 1, code: 'G001', name: '数显卡尺0-150', type: '卡尺', spec: '0-150mm', accuracy: '0.01mm', calibrationCycle: 12, lastCalDate: '2026-01-10', nextCalDate: '2027-01-10', status: '在用', keeper: '周八' },
  { id: 2, code: 'G002', name: '外径千分尺0-25', type: '千分尺', spec: '0-25mm', accuracy: '0.001mm', calibrationCycle: 6, lastCalDate: '2026-05-20', nextCalDate: '2026-11-20', status: '在用', keeper: '周八' },
  { id: 3, code: 'G003', name: '涂层测厚仪', type: '测厚仪', spec: '0-1000μm', accuracy: '±1μm', calibrationCycle: 12, lastCalDate: '2025-12-01', nextCalDate: '2026-12-01', status: '在用', keeper: '王五' },
  { id: 4, code: 'G004', name: '塞规组套', type: '量规', spec: '0.1-1.0mm', accuracy: '0.001mm', calibrationCycle: 24, lastCalDate: '2024-06-01', nextCalDate: '2026-06-01', status: '待检定', keeper: '赵六' },
  { id: 5, code: 'G005', name: '电子秤30kg', type: '电子秤', spec: '0-30kg', accuracy: '1g', calibrationCycle: 12, lastCalDate: '2026-02-14', nextCalDate: '2027-02-14', status: '在用', keeper: '赵六' },
]

/* ---- SPC 过程数据 ---- */
export const mockSpcDataList = [
  {
    materialNo: '330000168', materialName: '内框左盖组件', project: '尺寸长度', unit: 'mm', specMin: 944, specMax: 948, target: 946,
    points: Array.from({ length: 25 }, (_, i) => ({ batch: i + 1, value: Math.round((946 + Math.sin(i * 1.7) * 1.1 + (i % 5 - 2) * 0.35) * 10) / 10 })),
  },
  {
    materialNo: '330000025', materialName: '外壳筒身', project: '喷涂厚度', unit: 'μm', specMin: 50, specMax: 70, target: 60,
    points: Array.from({ length: 25 }, (_, i) => ({ batch: i + 1, value: Math.round((60 + Math.cos(i * 1.3) * 2 + (i % 4 - 1.5) * 1.2) * 10) / 10 })),
  },
]

/* ---- 库存库龄/呆滞 ---- */
export const mockInventoryAgingList = [
  { id: 1, materialNo: '330000168', materialName: '内框左盖组件', category: '冲压件', stock: 500, lastInboundDate: '2026-07-10', agingDays: 24, status: '正常' },
  { id: 2, materialNo: '302202135', materialName: '内胆组件', category: '冲压件', stock: 80, lastInboundDate: '2026-03-15', agingDays: 141, status: '呆滞' },
  { id: 3, materialNo: '330000025', materialName: '外壳筒身', category: '钣金件', stock: 120, lastInboundDate: '2026-05-28', agingDays: 67, status: '关注' },
  { id: 4, materialNo: '302303014000013', materialName: '组合端盖', category: '冲压件', stock: 260, lastInboundDate: '2026-06-20', agingDays: 44, status: '关注' },
  { id: 5, materialNo: '330000024', materialName: '外壳筒身(60L)', category: '钣金件', stock: 15, lastInboundDate: '2026-02-01', agingDays: 183, status: '呆滞' },
]

/* ---- 交接班记录 ---- */
export const mockHandoverList = [
  { id: 1, handoverNo: 'HO2026072401', workshop: '钣金车间', shift: '白班', team: '冲压一班', handoverBy: '张三', receiveBy: '李四', content: '冲压线1正常运行，模具冲头刚更换，需关注异响', abnormal: '无', createTime: '2026-07-24 16:30:00', status: '已完成' },
  { id: 2, handoverNo: 'HO2026072402', workshop: '总装车间', shift: '夜班', team: '总装一班', handoverBy: '孙七', receiveBy: '王五', content: '总装01线第3工位传感器偶发误报，已报设备维修', abnormal: '工位3传感器误报（已报设备维修）', createTime: '2026-07-24 00:30:00', status: '已完成' },
]

/* ==================== 系统管理 ==================== */

/* ---- 部门管理 ---- */
export const mockDepartmentList = [
  { id: 1, code: 'DEPT001', name: '生产部', manager: '王建国', phone: '13800001001', sort: 1, status: '启用', remark: '' },
  { id: 2, code: 'DEPT002', name: '质量部', manager: '李建国', phone: '13800001002', sort: 2, status: '启用', remark: '' },
  { id: 3, code: 'DEPT003', name: '设备部', manager: '张建国', phone: '13800001003', sort: 3, status: '启用', remark: '' },
  { id: 4, code: 'DEPT004', name: '仓储部', manager: '赵建国', phone: '13800001004', sort: 4, status: '启用', remark: '' },
  { id: 5, code: 'DEPT005', name: '计划部', manager: '孙伟', phone: '13800001005', sort: 5, status: '启用', remark: '' },
  { id: 6, code: 'DEPT006', name: '采购部', manager: '周杰', phone: '13800001006', sort: 6, status: '启用', remark: '' },
  { id: 7, code: 'DEPT007', name: '技术部', manager: '吴刚', phone: '13800001007', sort: 7, status: '启用', remark: '' },
  { id: 8, code: 'DEPT008', name: '行政部', manager: '郑涛', phone: '13800001008', sort: 8, status: '启用', remark: '' },
  { id: 9, code: 'DEPT009', name: '财务部', manager: '钱江', phone: '13800001009', sort: 9, status: '启用', remark: '' },
  { id: 10, code: 'DEPT010', name: 'IT部', manager: '陈明', phone: '13800001010', sort: 10, status: '启用', remark: '' },
]

/* ---- 系统控制参数 ---- */
export const mockSysParamList = [
  { id: 1, paramKey: 'QC_INSPECT_TRIGGER', paramName: '质检单生成规则', module: 'quality', paramValue: '首检：工单开工时自动生成；巡检：按触发条件定时生成；抽检：按批次抽检比例生成', placeholder: '请输入质检单生成规则', inputType: 'textarea', status: '启用', remark: '' },
  { id: 2, paramKey: 'QC_AQL_DEFAULT', paramName: '默认AQL抽检水平', module: 'quality', paramValue: '1.0', placeholder: '请输入AQL值', inputType: 'input', status: '启用', remark: '' },
  { id: 3, paramKey: 'QC_NCR_AUTO_CREATE', paramName: '不合格自动生成NCR', module: 'quality', paramValue: '启用', placeholder: '启用/禁用', inputType: 'input', status: '启用', remark: '' },
  { id: 4, paramKey: 'QC_NCR_AUTO_REWORK', paramName: 'NCR返工自动生成返工单', module: 'quality', paramValue: '启用', placeholder: '启用/禁用', inputType: 'input', status: '启用', remark: '' },
  { id: 5, paramKey: 'QC_SAMPLE_QTY_DEFAULT', paramName: '默认抽检数量', module: 'quality', paramValue: '5', placeholder: '请输入默认抽检数量', inputType: 'input', status: '启用', remark: '' },
  { id: 6, paramKey: 'ORDER_NO_PREFIX', paramName: '工单号前缀规则', module: 'production', paramValue: '前工序:WO, 总装:ASWO, 返工:RW', placeholder: '请输入工单号前缀规则', inputType: 'textarea', status: '启用', remark: '' },
  { id: 7, paramKey: 'PLAN_NO_PREFIX', paramName: '计划编号前缀规则', module: 'production', paramValue: '前工序:RSMO, 总装:ASMO', placeholder: '请输入计划编号前缀', inputType: 'input', status: '启用', remark: '' },
  { id: 8, paramKey: 'BARCODE_RULE', paramName: '条码生成规则', module: 'barcode', paramValue: '2位类型+8位日期+4位流水号（如:AS202607230001）', placeholder: '请输入条码规则', inputType: 'textarea', status: '启用', remark: '' },
  { id: 9, paramKey: 'STOCK_ALERT_DAYS', paramName: '库存预警天数', module: 'system', paramValue: '7', placeholder: '请输入预警天数', inputType: 'input', status: '启用', remark: '' },
  { id: 10, paramKey: 'QC_INSPECT_TIMEOUT', paramName: '检验超时提醒(小时)', module: 'quality', paramValue: '24', placeholder: '请输入超时时间', inputType: 'input', status: '启用', remark: '' },
  { id: 11, paramKey: 'DATA_RETENTION_DAYS', paramName: '数据保留天数', module: 'system', paramValue: '365', placeholder: '请输入保留天数', inputType: 'input', status: '启用', remark: '' },
  { id: 12, paramKey: 'REWORK_DEFAULT_PRIORITY', paramName: '返工工单默认优先级', module: 'production', paramValue: '高', placeholder: '高/中/低', inputType: 'input', status: '启用', remark: '' },
]

/* ---- 返工工单 ---- */
export const mockReworkOrderList = [
  { id: 1, reworkOrderNo: 'RW202607001', originalOrderNo: 'WO2025110002', ncrNo: 'NCR202607004', materialNo: '330000025', materialName: '外壳筒身', qty: 8, status: '已完工', createTime: '2026-07-23 11:00:00' },
  { id: 2, reworkOrderNo: 'RW202607002', originalOrderNo: 'WO2025110004', ncrNo: 'NCR202607001', materialNo: '302202135', materialName: '内胆组件', qty: 5, status: '已完工', createTime: '2026-07-23 10:00:00' },
  { id: 3, reworkOrderNo: 'RW202607003', originalOrderNo: 'ASWO202606003', ncrNo: 'NCR202607003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', qty: 2, status: '生产中', createTime: '2026-07-23 15:00:00' },
  { id: 4, reworkOrderNo: 'RW202607004', originalOrderNo: 'WO2025110009', ncrNo: 'NCR202607007', materialNo: '330000169', materialName: '内框右盖组件', qty: 6, status: '生产中', createTime: '2026-07-22 10:00:00' },
  { id: 5, reworkOrderNo: 'RW202607005', originalOrderNo: 'ASWO202606006', ncrNo: 'NCR202607006', materialNo: '0032004004000006', materialName: '热泵户式采暖', qty: 1, status: '已完工', createTime: '2026-07-22 15:00:00' },
  { id: 6, reworkOrderNo: 'RW202607006', originalOrderNo: 'WO2025110008', ncrNo: 'NCR202607010', materialNo: '302202136', materialName: '内胆组件(460)', qty: 7, status: '待派工', createTime: '2026-07-21 10:00:00' },
  { id: 7, reworkOrderNo: 'RW202607007', originalOrderNo: 'WO2025110009', ncrNo: 'NCR202607007', materialNo: '330000169', materialName: '内框右盖组件', qty: 3, status: '已完工', createTime: '2026-07-22 14:00:00' },
  { id: 8, reworkOrderNo: 'RW202607008', originalOrderNo: 'ASWO202606004', ncrNo: 'NCR202607009', materialNo: '0032004004000005', materialName: '热泵户式采暖', qty: 2, status: '已完工', createTime: '2026-07-20 12:00:00' },
  { id: 9, reworkOrderNo: 'RW202607009', originalOrderNo: 'WO2025110002', ncrNo: 'NCR202607004', materialNo: '330000025', materialName: '外壳筒身', qty: 3, status: '已完工', createTime: '2026-07-23 14:00:00' },
  { id: 10, reworkOrderNo: 'RW202607010', originalOrderNo: 'ASWO202606003', ncrNo: 'NCR202607003', materialNo: '124210029X02', materialName: 'KR15/150DN5W-M4FP', qty: 1, status: '待派工', createTime: '2026-07-23 16:00:00' },
]

/* ==================== 业务报表 ==================== */

/* ---- 工单完工统计 ---- */
export const mockReportCompletionList = [
  { id: 1, orderNo: 'WO2025110001', materialName: '内框左盖组件', planQty: 176, completedQty: 176, rate: 100, planDate: '2026-07-23', actualDate: '2026-07-23', type: '前工序', status: '已完工' },
  { id: 2, orderNo: 'WO2025110002', materialName: '外壳筒身', planQty: 500, completedQty: 320, rate: 64, planDate: '2026-07-23', actualDate: '', type: '前工序', status: '生产中' },
  { id: 3, orderNo: 'ASWO202606001', materialName: '热泵热水机', planQty: 50, completedQty: 25, rate: 50, planDate: '2026-07-23', actualDate: '', type: '总装', status: '生产中' },
  { id: 4, orderNo: 'ASWO202606002', materialName: 'KR10/100DN5W-M4FP', planQty: 40, completedQty: 40, rate: 100, planDate: '2026-07-23', actualDate: '2026-07-23', type: '总装', status: '已完工' },
  { id: 5, orderNo: 'WO2025110005', materialName: '组合端盖', planQty: 2017, completedQty: 2017, rate: 100, planDate: '2026-07-22', actualDate: '2026-07-22', type: '前工序', status: '已完工' },
  { id: 6, orderNo: 'ASWO202606004', materialName: '热泵户式采暖', planQty: 75, completedQty: 75, rate: 100, planDate: '2026-07-22', actualDate: '2026-07-22', type: '总装', status: '已完工' },
  { id: 7, orderNo: 'WO2025110004', materialName: '内胆组件', planQty: 800, completedQty: 500, rate: 62.5, planDate: '2026-07-23', actualDate: '', type: '前工序', status: '生产中' },
  { id: 8, orderNo: 'ASWO202606003', materialName: 'KR15/150DN5W-M4FP', planQty: 60, completedQty: 30, rate: 50, planDate: '2026-07-24', actualDate: '', type: '总装', status: '生产中' },
  { id: 9, orderNo: 'WO2025110008', materialName: '内胆组件(460)', planQty: 600, completedQty: 600, rate: 100, planDate: '2026-07-22', actualDate: '2026-07-22', type: '前工序', status: '已完工' },
  { id: 10, orderNo: 'ASWO202606006', materialName: '热泵户式采暖(16KW)', planQty: 55, completedQty: 55, rate: 100, planDate: '2026-07-22', actualDate: '2026-07-22', type: '总装', status: '已完工' },
]

/* ---- 质量统计报表 ---- */
export const mockReportQualityList = [
  { id: 1, month: '2026-07', materialName: '内框左盖组件', checkType: '来料检验', total: 45, pass: 43, fail: 2, rate: 95.6, defectDesc: '毛刺超标' },
  { id: 2, month: '2026-07', materialName: '外壳筒身', checkType: '过程检验', total: 38, pass: 35, fail: 3, rate: 92.1, defectDesc: '喷涂不均匀' },
  { id: 3, month: '2026-07', materialName: '热泵热水机', checkType: 'OQC', total: 25, pass: 24, fail: 1, rate: 96.0, defectDesc: '接线端子松动' },
  { id: 4, month: '2026-07', materialName: '内胆组件', checkType: '来料检验', total: 30, pass: 28, fail: 2, rate: 93.3, defectDesc: '搪瓷厚度不均' },
  { id: 5, month: '2026-07', materialName: '组合端盖', checkType: '过程检验', total: 42, pass: 40, fail: 2, rate: 95.2, defectDesc: '密封圈安装不到位' },
  { id: 6, month: '2026-07', materialName: 'KR15/150DN5W-M4FP', checkType: 'OQC', total: 15, pass: 14, fail: 1, rate: 93.3, defectDesc: '压缩机噪音超标' },
  { id: 7, month: '2026-06', materialName: '内框左盖组件', checkType: '来料检验', total: 52, pass: 50, fail: 2, rate: 96.2, defectDesc: '尺寸偏差' },
  { id: 8, month: '2026-06', materialName: '外壳筒身', checkType: '过程检验', total: 45, pass: 42, fail: 3, rate: 93.3, defectDesc: '焊接强度不足' },
  { id: 9, month: '2026-06', materialName: '热泵热水机', checkType: 'OQC', total: 20, pass: 19, fail: 1, rate: 95.0, defectDesc: '外观划伤' },
  { id: 10, month: '2026-06', materialName: '内胆组件', checkType: '来料检验', total: 35, pass: 33, fail: 2, rate: 94.3, defectDesc: '搪瓷表面气泡' },
]

/* ---- 库存周转报表 ---- */
export const mockReportStockList = [
  { id: 1, materialNo: '330000168', materialName: '内框左盖组件', warehouse: '半成品仓', beginQty: 400, inQty: 500, outQty: 380, endQty: 520, turnover: 0.73 },
  { id: 2, materialNo: '330000025', materialName: '外壳筒身', warehouse: '半成品仓', beginQty: 150, inQty: 200, outQty: 230, endQty: 120, turnover: 1.92 },
  { id: 3, materialNo: '302202135', materialName: '内胆组件', warehouse: '半成品仓', beginQty: 100, inQty: 150, outQty: 170, endQty: 80, turnover: 2.13 },
  { id: 4, materialNo: '302303014000013', materialName: '组合端盖', warehouse: '半成品仓', beginQty: 300, inQty: 400, outQty: 350, endQty: 350, turnover: 1.0 },
  { id: 5, materialNo: '0032001005000005', materialName: '热泵热水机', warehouse: '成品仓', beginQty: 20, inQty: 25, outQty: 20, endQty: 25, turnover: 0.89 },
  { id: 6, materialNo: '124210028X01', materialName: '控制器主板', warehouse: '原材料仓', beginQty: 80, inQty: 100, outQty: 120, endQty: 60, turnover: 1.71 },
  { id: 7, materialNo: '330000026', materialName: '外壳筒身(80L)', warehouse: '半成品仓', beginQty: 180, inQty: 200, outQty: 180, endQty: 200, turnover: 1.0 },
  { id: 8, materialNo: '330000024', materialName: '外壳筒身(60L)', warehouse: '半成品仓', beginQty: 50, inQty: 80, outQty: 100, endQty: 30, turnover: 2.22 },
  { id: 9, materialNo: '302202136', materialName: '内胆组件(460)', warehouse: '半成品仓', beginQty: 120, inQty: 150, outQty: 120, endQty: 150, turnover: 0.89 },
  { id: 10, materialNo: '0032004004000004', materialName: '热泵户式采暖(8KW)', warehouse: '成品仓', beginQty: 10, inQty: 15, outQty: 10, endQty: 15, turnover: 0.83 },
]

/* ==================== ESOP ==================== */

export const mockEsopList = [
  // === 热泵热水机(KR16) 的总装ESOP ===
  { id: 1, docNo: 'SOP001', process: '上线扫码', workstation: '上线扫码工位', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V2.0', content: '扫码绑定工单，核对物料型号与工单一致，确认外观无损伤后上线', fileList: [], status: '启用', updateTime: '2026-07-20 10:00:00' },
  { id: 2, docNo: 'SOP002', process: '关键件绑定', workstation: '关键件绑定工位', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V1.5', content: '扫描压缩机、控制器主板、换热器条码进行绑定，核对BOM清单', fileList: [], status: '启用', updateTime: '2026-07-19 14:00:00' },
  { id: 3, docNo: 'SOP003', process: '部件组装', workstation: '部件组装工位1', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V3.0', content: '按工艺卡顺序安装内胆、外壳、端盖，扭矩值参照标准：M6=8N·m, M8=15N·m', fileList: [], status: '启用', updateTime: '2026-07-18 09:00:00' },
  { id: 4, docNo: 'SOP004', process: '电气接线', workstation: '电气接线工位', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V1.2', content: '按接线图连接电源线、信号线，接线端子扭矩0.5N·m，绝缘电阻≥1MΩ', fileList: [], status: '启用', updateTime: '2026-07-17 11:00:00' },
  { id: 5, docNo: 'SOP005', process: '冷媒充注', workstation: '冷媒充注工位', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V2.5', content: 'R290冷媒充注量1.2kg±0.05kg，充注后检漏，静压保持5min无泄漏', fileList: [], status: '启用', updateTime: '2026-07-16 15:00:00' },
  { id: 6, docNo: 'SOP006', process: '整机测试', workstation: '测试工位', line: '整机测试线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V1.8', content: '额定制热量≥16kW, COP≥4.0, 噪音≤52dB(A), 电气安全4项全检', fileList: [], status: '启用', updateTime: '2026-07-15 10:00:00' },
  { id: 7, docNo: 'SOP007', process: '下线扫码', workstation: '下线扫码工位', line: '总装01线', productNo: '0032001005000005', productName: '热泵热水机(KR16/250DN5W-D8)', version: 'V1.3', content: '扫描条码确认下线，系统自动关联OQC检验单，合格后转入成品仓', fileList: [], status: '启用', updateTime: '2026-07-14 14:00:00' },

  // === 热泵户式采暖(R290 8KW) 的总装ESOP（不同产品，不同工艺参数）===
  { id: 11, docNo: 'SOP011', process: '上线扫码', workstation: '上线扫码工位', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '扫码绑定工单，核对R290 8KW型号，确认外观无损伤后上线', fileList: [], status: '启用', updateTime: '2026-07-20 10:00:00' },
  { id: 12, docNo: 'SOP012', process: '关键件绑定', workstation: '关键件绑定工位', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '扫描KR8压缩机、V2.3控制器、板式换热器条码绑定', fileList: [], status: '启用', updateTime: '2026-07-19 14:00:00' },
  { id: 13, docNo: 'SOP013', process: '部件组装', workstation: '部件组装工位1', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '采暖机型专用工艺：安装板式换热器+膨胀阀+四通阀，管路焊接充氮保护', fileList: [], status: '启用', updateTime: '2026-07-18 09:00:00' },
  { id: 14, docNo: 'SOP014', process: '电气接线', workstation: '电气接线工位', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '采暖机型接线：增加水泵联动信号线、防冻保护传感器接线', fileList: [], status: '启用', updateTime: '2026-07-17 11:00:00' },
  { id: 15, docNo: 'SOP015', process: '冷媒充注', workstation: '冷媒充注工位', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: 'R290冷媒充注量0.85kg±0.03kg（8KW机型），充注后检漏', fileList: [], status: '启用', updateTime: '2026-07-16 15:00:00' },
  { id: 16, docNo: 'SOP016', process: '整机测试', workstation: '测试工位', line: '整机测试线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '额定制热量≥8kW, COP≥4.2, 出水温度55℃工况测试, 噪音≤48dB(A)', fileList: [], status: '启用', updateTime: '2026-07-15 10:00:00' },
  { id: 17, docNo: 'SOP017', process: '下线扫码', workstation: '下线扫码工位', line: '总装02线', productNo: '0032004004000004', productName: '热泵户式采暖(R290 8KW)', version: 'V1.0', content: '扫描条码确认下线，采暖机型需额外检查水泵接口密封性', fileList: [], status: '启用', updateTime: '2026-07-14 14:00:00' },

  // === 通用ESOP（适用于所有产品）===
  { id: 20, docNo: 'SOP020', process: '冲压工序', workstation: '冲压工位1', line: '', productNo: '', productName: '通用', version: 'V2.0', content: '冲压操作标准作业程序：模具安装→首件确认→批量生产→末件检验', fileList: [], status: '启用', updateTime: '2026-07-20 10:00:00' },
  { id: 21, docNo: 'SOP021', process: '焊接工序', workstation: '焊接工位1', line: '', productNo: '', productName: '通用', version: 'V1.5', content: '焊接操作标准作业程序：电流120A, 焊速30cm/min, 氩气流量8L/min', fileList: [], status: '启用', updateTime: '2026-07-19 14:00:00' },
  { id: 22, docNo: 'SOP022', process: '喷涂工序', workstation: '喷涂工位1', line: '', productNo: '', productName: '通用', version: 'V3.0', content: '喷涂操作标准作业程序：底漆60μm+面漆40μm，烘烤温度180℃/20min', fileList: [], status: '启用', updateTime: '2026-07-18 09:00:00' },
  { id: 23, docNo: 'SOP023', process: '搪瓷工序', workstation: '搪瓷工位1', line: '', productNo: '', productName: '通用', version: 'V1.2', content: '搪瓷操作标准作业程序：搪瓷厚度0.3-0.5mm，烧结温度820℃', fileList: [], status: '启用', updateTime: '2026-07-17 11:00:00' },
]

/* ==================== 安灯管理 ==================== */

export const mockAndonList = [
  { id: 1, callNo: 'AND202607001', callType: '质量', line: '总装01线', location: '总装01线-工位3', description: '装配质量异常', createTime: '2026-07-23 09:15:30', status: '已关闭', remark: '已更换零件' },
  { id: 2, callNo: 'AND202607002', callType: '设备', line: '冲压线1', location: '冲压线1-冲压工位2', description: '冲床异响', createTime: '2026-07-23 10:20:00', status: '已关闭', remark: '模具调整完成' },
  { id: 3, callNo: 'AND202607003', callType: '物料', line: '总装02线', location: '总装02线-上线扫码', description: '物料短缺', createTime: '2026-07-23 11:00:00', status: '已关闭', remark: '物料已配送到位' },
  { id: 4, callNo: 'AND202607004', callType: '质量', line: '喷涂线1', location: '喷涂线1-喷涂工位1', description: '喷涂不均匀', createTime: '2026-07-23 13:30:00', status: '处理中', remark: '正在调整喷涂参数' },
  { id: 5, callNo: 'AND202607005', callType: '设备', line: '折弯线1', location: '折弯线1-折弯工位', description: '液压系统压力不足', createTime: '2026-07-23 14:00:00', status: '已关闭', remark: '液压油补充完成' },
  { id: 6, callNo: 'AND202607006', callType: '其他', line: '总装01线', location: '总装01线-电气接线', description: '工具损坏', createTime: '2026-07-22 09:00:00', status: '已关闭', remark: '已更换新工具' },
  { id: 7, callNo: 'AND202607007', callType: '质量', line: '搪瓷线1', location: '搪瓷线1-搪瓷工位', description: '搪瓷表面有气泡', createTime: '2026-07-22 10:30:00', status: '已关闭', remark: '调整搪瓷温度' },
  { id: 8, callNo: 'AND202607008', callType: '设备', line: '焊接线1', location: '焊接线1-焊接工位1', description: '焊接电极磨损', createTime: '2026-07-22 14:00:00', status: '已关闭', remark: '已更换电极头' },
  { id: 9, callNo: 'AND202607009', callType: '物料', line: '总装01线', location: '总装01线-关键件绑定', description: '关键件标签错误', createTime: '2026-07-22 15:00:00', status: '已关闭', remark: '已重新贴标' },
  { id: 10, callNo: 'AND202607010', callType: '质量', line: '总装02线', location: '总装02线-测试工位', description: '测试数据异常', createTime: '2026-07-21 09:00:00', status: '已关闭', remark: '测试设备校准完成' },
]

/* ==================== 预警通知 ==================== */

export const mockAlertList = [
  { id: 1, type: '库存', level: '紧急', title: '控制器主板库存不足', content: '控制器主板当前库存60块，低于安全库存100块', createTime: '2026-07-23 08:00:00', status: '未处理' },
  { id: 2, type: '库存', level: '一般', title: '外壳筒身(60L)库存偏低', content: '外壳筒身(60L)当前库存30件，低于安全库存100件', createTime: '2026-07-23 08:00:00', status: '未处理' },
  { id: 3, type: '保养', level: '一般', title: '液压折弯机保养提醒', content: '液压折弯机一级保养计划日期：2026-07-25', createTime: '2026-07-23 08:00:00', status: '未处理' },
  { id: 4, type: '检验', level: '紧急', title: 'OQC检验超时', content: 'OQC202607005检验单已超时未完成', createTime: '2026-07-23 15:00:00', status: '未处理' },
  { id: 5, type: '安灯', level: '一般', title: '喷涂线安灯未关闭', content: 'AND202607004安灯已超过30分钟未关闭', createTime: '2026-07-23 14:00:00', status: '未处理' },
  { id: 6, type: '库存', level: '一般', title: '润滑油库存偏低', content: '润滑油当前库存8桶，低于安全库存5桶', createTime: '2026-07-22 08:00:00', status: '已处理' },
  { id: 7, type: '保养', level: '紧急', title: '检漏仪维修保养提醒', content: '检漏仪维修保养计划日期：2026-07-24', createTime: '2026-07-22 08:00:00', status: '已处理' },
  { id: 8, type: '检验', level: '一般', title: '来料检验提醒', content: 'PO20260723002待入库，需要安排来料检验', createTime: '2026-07-23 10:00:00', status: '已处理' },
  { id: 9, type: '安灯', level: '一般', title: '折弯线安灯已关闭', content: 'AND202607005安灯已由设备员B关闭', createTime: '2026-07-23 14:30:00', status: '已处理' },
  { id: 10, type: '库存', level: '紧急', title: '激光切割镜片库存不足', content: '激光切割镜片当前库存1片，低于安全库存2片', createTime: '2026-07-21 08:00:00', status: '已处理' },
]

/* ==================== 工装模具 ==================== */

/* ---- 模具台账 ---- */
/* ---- 模具分类 ---- */
export const mockMoldCategoryList = [
  { id: 1, code: 'MC001', name: '冲压模具', description: '用于冲压加工的模具', status: '启用', remark: '' },
  { id: 2, code: 'MC002', name: '折弯模具', description: '用于折弯加工的模具', status: '启用', remark: '' },
  { id: 3, code: 'MC003', name: '焊接模具', description: '用于焊接定位的模具', status: '启用', remark: '' },
  { id: 4, code: 'MC004', name: '搪瓷模具', description: '用于搪瓷烧结的模具', status: '启用', remark: '' },
  { id: 5, code: 'MC005', name: '喷涂模具', description: '用于喷涂定型的模具', status: '启用', remark: '' },
]

/* ---- 上下模点检保养项（按分类维护）---- */
export const mockMoldCheckMaintItemList = [
  { id: 1, categoryNo: 'MC001', categoryName: '冲压模具', itemType: '上模点检', itemName: '模具安装牢固度', checkMethod: '目视+手感', standard: '无松动、无偏移', status: '启用', remark: '' },
  { id: 2, categoryNo: 'MC001', categoryName: '冲压模具', itemType: '上模点检', itemName: '模具刃口锋利度', checkMethod: '目视+试冲', standard: '刃口无崩缺、毛刺≤0.1mm', status: '启用', remark: '' },
  { id: 3, categoryNo: 'MC001', categoryName: '冲压模具', itemType: '下模点检', itemName: '下模座平整度', checkMethod: '水平仪检测', standard: '平面度≤0.02mm', status: '启用', remark: '' },
  { id: 4, categoryNo: 'MC001', categoryName: '冲压模具', itemType: '保养', itemName: '模具清洗润滑', checkMethod: '清洁+涂油', standard: '无锈蚀、无残渣', status: '启用', remark: '' },
  { id: 5, categoryNo: 'MC002', categoryName: '折弯模具', itemType: '上模点检', itemName: '上模V槽磨损', checkMethod: '卡尺测量', standard: 'V槽宽度偏差≤0.05mm', status: '启用', remark: '' },
  { id: 6, categoryNo: 'MC002', categoryName: '折弯模具', itemType: '下模点检', itemName: '下模定位销', checkMethod: '目视+手感', standard: '无松动、无磨损', status: '启用', remark: '' },
  { id: 7, categoryNo: 'MC002', categoryName: '折弯模具', itemType: '保养', itemName: '模具涂防锈油', checkMethod: '涂抹', standard: '均匀覆盖工作面', status: '启用', remark: '' },
  { id: 8, categoryNo: 'MC003', categoryName: '焊接模具', itemType: '上模点检', itemName: '定位块磨损', checkMethod: '卡尺测量', standard: '磨损量≤0.1mm', status: '启用', remark: '' },
  { id: 9, categoryNo: 'MC003', categoryName: '焊接模具', itemType: '保养', itemName: '焊渣清理', checkMethod: '打磨清理', standard: '无焊渣残留', status: '启用', remark: '' },
  { id: 10, categoryNo: 'MC004', categoryName: '搪瓷模具', itemType: '上模点检', itemName: '模具表面光洁度', checkMethod: '目视', standard: '无裂纹、无气泡', status: '启用', remark: '' },
]

/* ---- 模具库位 ---- */
export const mockMoldLocationList = [
  { id: 1, code: 'ML001', name: '模具库位A', type: '冲压模具区', capacity: 20, usedCount: 6, warehouse: '模具库', status: '启用', remark: '存放冲压类模具' },
  { id: 2, code: 'ML002', name: '模具库位B', type: '折弯模具区', capacity: 15, usedCount: 3, warehouse: '模具库', status: '启用', remark: '存放折弯类模具' },
  { id: 3, code: 'ML003', name: '模具库位C', type: '焊接模具区', capacity: 10, usedCount: 2, warehouse: '模具库', status: '启用', remark: '存放焊接类模具' },
  { id: 4, code: 'ML004', name: '模具库位D', type: '搪瓷模具区', capacity: 10, usedCount: 1, warehouse: '模具库', status: '启用', remark: '存放搪瓷类模具' },
  { id: 5, code: 'ML005', name: '待修区', type: '维修暂存', capacity: 5, usedCount: 1, warehouse: '模具库', status: '启用', remark: '存放待维修模具' },
]

/* ---- 模具周期保养定义 ---- */
export const mockMoldCycleMaintDefList = [
  { id: 1, defNo: 'MCMD001', defName: '冲压模具日常保养', categoryNo: 'MC001', categoryName: '冲压模具', cycleType: '使用次数', cycleValue: 5000, cycleUnit: '次', maintenanceContent: '清洗模具表面,涂防锈油,检查刃口', status: '启用', remark: '' },
  { id: 2, defNo: 'MCMD002', defName: '冲压模具一级保养', categoryNo: 'MC001', categoryName: '冲压模具', cycleType: '使用次数', cycleValue: 15000, cycleUnit: '次', maintenanceContent: '全面清洗,更换易损件,精度校准', status: '启用', remark: '' },
  { id: 3, defNo: 'MCMD003', defName: '折弯模具日常保养', categoryNo: 'MC002', categoryName: '折弯模具', cycleType: '使用次数', cycleValue: 3000, cycleUnit: '次', maintenanceContent: '清洗V槽,涂润滑脂,检查定位销', status: '启用', remark: '' },
  { id: 4, defNo: 'MCMD004', defName: '折弯模具一级保养', categoryNo: 'MC002', categoryName: '折弯模具', cycleType: '使用次数', cycleValue: 10000, cycleUnit: '次', maintenanceContent: '全面清洗,V槽精度检测,更换磨损件', status: '启用', remark: '' },
  { id: 5, defNo: 'MCMD005', defName: '焊接模具日常保养', categoryNo: 'MC003', categoryName: '焊接模具', cycleType: '使用次数', cycleValue: 2000, cycleUnit: '次', maintenanceContent: '清理焊渣,检查定位块', status: '启用', remark: '' },
  { id: 6, defNo: 'MCMD006', defName: '搪瓷模具日常保养', categoryNo: 'MC004', categoryName: '搪瓷模具', cycleType: '天数', cycleValue: 7, cycleUnit: '天', maintenanceContent: '检查表面光洁度,涂保护层', status: '启用', remark: '' },
]

/* ---- 模具台账（增加分类字段）---- */
export const mockToolingList = [
  { id: 1, code: 'MOLD001', name: '内框冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床1号', lifeLimit: 20000, usedCount: 12580, remainLife: 7420, status: '使用中' },
  { id: 2, code: 'MOLD002', name: '外壳冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床2号', lifeLimit: 15000, usedCount: 8320, remainLife: 6680, status: '使用中' },
  { id: 3, code: 'MOLD003', name: '端盖折弯模具', type: '折弯模具', categoryNo: 'MC002', categoryName: '折弯模具', location: '模具库位B', equipName: '液压折弯机', lifeLimit: 20000, usedCount: 15100, remainLife: 4900, status: '待保养' },
  { id: 4, code: 'MOLD004', name: '内胆冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床1号', lifeLimit: 15000, usedCount: 6750, remainLife: 8250, status: '已保养' },
  { id: 5, code: 'MOLD005', name: '筒身焊接模具', type: '焊接模具', categoryNo: 'MC003', categoryName: '焊接模具', location: '模具库位C', equipName: '点焊机1号', lifeLimit: 12000, usedCount: 9200, remainLife: 2800, status: '使用中' },
  { id: 6, code: 'MOLD006', name: '80L外壳冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床3号', lifeLimit: 15000, usedCount: 5400, remainLife: 9600, status: '使用中' },
  { id: 7, code: 'MOLD007', name: '60L外壳冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床2号', lifeLimit: 15000, usedCount: 3200, remainLife: 11800, status: '使用中' },
  { id: 8, code: 'MOLD008', name: '460内胆冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位B', equipName: '数控冲床1号', lifeLimit: 15000, usedCount: 7800, remainLife: 7200, status: '待保养' },
  { id: 9, code: 'MOLD009', name: '黑色端盖折弯模具', type: '折弯模具', categoryNo: 'MC002', categoryName: '折弯模具', location: '模具库位C', equipName: '液压折弯机', lifeLimit: 20000, usedCount: 4500, remainLife: 15500, status: '使用中' },
  { id: 10, code: 'MOLD010', name: '右盖冲压模具', type: '冲压模具', categoryNo: 'MC001', categoryName: '冲压模具', location: '模具库位A', equipName: '数控冲床3号', lifeLimit: 15000, usedCount: 2100, remainLife: 12900, status: '已保养' },
]

/* ---- 模具上机/下机记录 ---- */
export const mockToolingRecordList = [
  {
    id: 1, toolingCode: 'MOLD001', toolingName: '内框冲压模具', action: '上机', line: '冲压线1',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:00:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:03:00' },
      { project: '安装面清洁', standard: '安装面无油污、无毛刺', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:05:00' },
      { project: '吊装就位', standard: '平稳就位、无碰撞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:08:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标、防松标记', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:12:00' },
    ],
  },
  {
    id: 2, toolingCode: 'MOLD002', toolingName: '外壳冲压模具', action: '上机', line: '冲压线2',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:30:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:33:00' },
      { project: '安装面清洁', standard: '安装面无油污、无毛刺', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:35:00' },
      { project: '吊装就位', standard: '平稳就位、无碰撞', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:38:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标、防松标记', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:40:00' },
    ],
  },
  {
    id: 3, toolingCode: 'MOLD003', toolingName: '端盖折弯模具', action: '上机', line: '折弯线1',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员C', checkTime: '2026-07-23 09:00:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员C', checkTime: '2026-07-23 09:03:00' },
      { project: '安装面清洁', standard: '安装面无油污', result: '正常', checker: '操作员C', checkTime: '2026-07-23 09:05:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员C', checkTime: '2026-07-23 09:08:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员C', checkTime: '2026-07-23 09:10:00' },
    ],
  },
  {
    id: 4, toolingCode: 'MOLD004', toolingName: '内胆冲压模具', action: '上机', line: '冲压线1',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员A', checkTime: '2026-07-23 09:30:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-23 09:33:00' },
      { project: '安装面清洁', standard: '安装面无油污', result: '正常', checker: '操作员A', checkTime: '2026-07-23 09:35:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员A', checkTime: '2026-07-23 09:38:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员A', checkTime: '2026-07-23 09:40:00' },
    ],
  },
  {
    id: 5, toolingCode: 'MOLD005', toolingName: '筒身焊接模具', action: '上机', line: '焊接线1',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员D', checkTime: '2026-07-23 10:00:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员D', checkTime: '2026-07-23 10:03:00' },
      { project: '定位面检查', standard: '定位面平整无毛刺', result: '正常', checker: '操作员D', checkTime: '2026-07-23 10:05:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员D', checkTime: '2026-07-23 10:08:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员D', checkTime: '2026-07-23 10:10:00' },
    ],
  },
  {
    id: 6, toolingCode: 'MOLD001', toolingName: '内框冲压模具', action: '下机', line: '冲压线1',
    items: [
      { project: '模具表面清洁', standard: '无铁屑、无油污', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:00:00' },
      { project: '刃口防护', standard: '刃口涂防锈油', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:03:00' },
      { project: '固定螺栓松开', standard: '对角松开、无卡滞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:06:00' },
      { project: '模具吊出', standard: '平稳吊出、无碰撞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:10:00' },
      { project: '归位存放', standard: '存放位正确、标识清楚', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:12:00' },
    ],
  },
  {
    id: 7, toolingCode: 'MOLD002', toolingName: '外壳冲压模具', action: '下机', line: '冲压线2',
    items: [
      { project: '模具表面清洁', standard: '无铁屑、无油污', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:30:00' },
      { project: '刃口防护', standard: '刃口涂防锈油', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:33:00' },
      { project: '固定螺栓松开', standard: '对角松开', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:36:00' },
      { project: '模具吊出', standard: '平稳吊出', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:38:00' },
      { project: '归位存放', standard: '存放位正确', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:40:00' },
    ],
  },
  {
    id: 8, toolingCode: 'MOLD006', toolingName: '80L外壳冲压模具', action: '上机', line: '冲压线1',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:00:00' },
      { project: '模具外观检查', standard: '无裂纹', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:03:00' },
      { project: '安装面清洁', standard: '无油污', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:05:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:08:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:10:00' },
    ],
  },
  {
    id: 9, toolingCode: 'MOLD007', toolingName: '侧板折弯模具', action: '上机', line: '折弯线2',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:30:00' },
      { project: '模具外观检查', standard: '无裂纹', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:33:00' },
      { project: '安装面清洁', standard: '无油污', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:35:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:38:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:40:00' },
    ],
  },
  {
    id: 10, toolingCode: 'MOLD008', toolingName: '460内胆冲压模具', action: '上机', line: '冲压线2',
    items: [
      { project: '模具编号核对', standard: '与工单一致', result: '正常', checker: '操作员B', checkTime: '2026-07-22 09:00:00' },
      { project: '模具外观检查', standard: '无裂纹', result: '正常', checker: '操作员B', checkTime: '2026-07-22 09:03:00' },
      { project: '安装面清洁', standard: '无油污', result: '正常', checker: '操作员B', checkTime: '2026-07-22 09:05:00' },
      { project: '吊装就位', standard: '平稳就位', result: '正常', checker: '操作员B', checkTime: '2026-07-22 09:08:00' },
      { project: '固定螺栓锁紧', standard: '力矩达标', result: '正常', checker: '操作员B', checkTime: '2026-07-22 09:10:00' },
    ],
  },
]

/* ---- 模具点检 ---- */
export const mockToolingCheckList = [
  {
    id: 1, toolingCode: 'MOLD001', toolingName: '内框冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:00:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:03:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好、间隙正常', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:06:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:10:00' },
    ],
  },
  {
    id: 2, toolingCode: 'MOLD002', toolingName: '外壳冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:00:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:03:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好、间隙正常', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:06:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员B', checkTime: '2026-07-23 08:10:00' },
    ],
  },
  {
    id: 3, toolingCode: 'MOLD003', toolingName: '端盖折弯模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:15:00' },
      { project: '折弯面检查', standard: '折弯面无磨损、无压痕', result: '异常', checker: '操作员C', checkTime: '2026-07-23 08:18:00' },
      { project: '定位装置检查', standard: '定位销无磨损、定位准确', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:20:00' },
      { project: '回弹补偿检查', standard: '回弹补偿量正确', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:22:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员C', checkTime: '2026-07-23 08:25:00' },
    ],
  },
  {
    id: 4, toolingCode: 'MOLD004', toolingName: '内胆冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:30:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:33:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:36:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:38:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-23 08:40:00' },
    ],
  },
  {
    id: 5, toolingCode: 'MOLD005', toolingName: '筒身焊接模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:00:00' },
      { project: '定位面检查', standard: '定位面无毛刺、平整', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:03:00' },
      { project: '夹紧机构检查', standard: '夹紧力足够、动作顺畅', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:06:00' },
      { project: '冷却水路检查', standard: '水路通畅无堵塞', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员D', checkTime: '2026-07-23 08:10:00' },
    ],
  },
  {
    id: 6, toolingCode: 'MOLD001', toolingName: '内框冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:00:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:03:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:06:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:10:00' },
    ],
  },
  {
    id: 7, toolingCode: 'MOLD002', toolingName: '外壳冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:00:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:03:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:06:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:10:00' },
    ],
  },
  {
    id: 8, toolingCode: 'MOLD003', toolingName: '端盖折弯模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:15:00' },
      { project: '折弯面检查', standard: '折弯面无磨损、无压痕', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:18:00' },
      { project: '定位装置检查', standard: '定位销无磨损', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:20:00' },
      { project: '回弹补偿检查', standard: '回弹补偿量正确', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:22:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员C', checkTime: '2026-07-22 08:25:00' },
    ],
  },
  {
    id: 9, toolingCode: 'MOLD004', toolingName: '内胆冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:30:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:33:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:36:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:38:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-22 08:40:00' },
    ],
  },
  {
    id: 10, toolingCode: 'MOLD006', toolingName: '80L外壳冲压模具',
    items: [
      { project: '模具安装牢固度', standard: '安装螺栓紧固、无松动', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:00:00' },
      { project: '冲头刃口检查', standard: '刃口锋利、无崩刃', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:03:00' },
      { project: '导向装置检查', standard: '导柱导套润滑良好', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:06:00' },
      { project: '退料板检查', standard: '退料灵活、无卡滞', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:08:00' },
      { project: '模具外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员B', checkTime: '2026-07-22 08:10:00' },
    ],
  },
]

/* ---- 模具维保计划 ---- */
export const mockToolingMaintList = [
  {
    id: 1, toolingCode: 'MOLD003', toolingName: '端盖折弯模具', maintType: '一级保养', planDate: '2026-07-25', status: '待保养',
    items: [
      { project: '模具拆卸检查', standard: '各部件无损坏', result: '正常', checker: '', checkTime: '' },
      { project: '导向面清洗润滑', standard: '导向面无拉伤、润滑良好', result: '正常', checker: '', checkTime: '' },
      { project: '冲头刃口修磨', standard: '刃口锋利、无崩刃', result: '正常', checker: '', checkTime: '' },
      { project: '弹簧组件检查', standard: '弹性充足、无断裂', result: '正常', checker: '', checkTime: '' },
      { project: '组装后试模', standard: '试模产品合格', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 2, toolingCode: 'MOLD008', toolingName: '460内胆冲压模具', maintType: '一级保养', planDate: '2026-07-26', status: '待保养',
    items: [
      { project: '模具拆卸检查', standard: '各部件无损坏', result: '正常', checker: '', checkTime: '' },
      { project: '导向面清洗润滑', standard: '导向面无拉伤', result: '正常', checker: '', checkTime: '' },
      { project: '冲头刃口修磨', standard: '刃口锋利', result: '正常', checker: '', checkTime: '' },
      { project: '退料板检查', standard: '退料灵活', result: '正常', checker: '', checkTime: '' },
      { project: '组装后试模', standard: '试模产品合格', result: '正常', checker: '', checkTime: '' },
    ],
  },
  {
    id: 3, toolingCode: 'MOLD004', toolingName: '内胆冲压模具', maintType: '日常保养', planDate: '2026-07-23', status: '已保养',
    items: [
      { project: '模具表面清洁', standard: '无油污、无铁屑', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:00:00' },
      { project: '导向面润滑', standard: '润滑脂充足', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:05:00' },
      { project: '紧固件检查', standard: '无松动', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:08:00' },
      { project: '外观检查', standard: '无裂纹、无变形', result: '正常', checker: '操作员A', checkTime: '2026-07-23 16:10:00' },
    ],
  },
  {
    id: 4, toolingCode: 'MOLD010', toolingName: '右盖冲压模具', maintType: '日常保养', planDate: '2026-07-23', status: '已保养',
    items: [
      { project: '模具表面清洁', standard: '无油污', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:00:00' },
      { project: '导向面润滑', standard: '润滑脂充足', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:05:00' },
      { project: '紧固件检查', standard: '无松动', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:08:00' },
      { project: '外观检查', standard: '无裂纹', result: '正常', checker: '操作员B', checkTime: '2026-07-23 16:10:00' },
    ],
  },
  {
    id: 5, toolingCode: 'MOLD001', toolingName: '内框冲压模具', maintType: '二级保养', planDate: '2026-07-28', status: '待保养',
    items: [
      { project: '模具全面拆解', standard: '各部件分类摆放', result: '正常', checker: '', checkTime: '' },
      { project: '磨损件更换', standard: '按磨损标准更换', result: '正常', checker: '', checkTime: '' },
      { project: '精度检测', standard: '各配合面间隙达标', result: '正常', checker: '', checkTime: '' },
      { project: '重新装配', standard: '装配间隙正确', result: '正常', checker: '', checkTime: '' },
      { project: '试模验证', standard: '试模产品合格', result: '正常', checker: '', checkTime: '' },
    ],
  },
]
