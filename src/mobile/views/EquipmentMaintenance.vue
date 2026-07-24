<template>
  <div class="mobile-page">
    <template v-if="!selectedEquip">
      <div class="section-card">
        <div class="section-title">待保养设备 ({{ pendingList.length }})</div>
        <div v-if="pendingList.length === 0" style="text-align:center;padding:24px;color:#999">今日所有设备已保养完成</div>
        <div v-for="e in pendingList" :key="e.code" class="equip-card" @click="onSelectEquip(e)">
          <div class="equip-card-header">
            <span class="equip-code">{{ e.code }}</span>
            <a-tag color="orange" size="small">待保养</a-tag>
          </div>
          <div class="equip-card-name">{{ e.name }}</div>
          <div class="equip-card-meta">{{ e.type }} · {{ e.workshop }}</div>
        </div>
      </div>
 
    </template>

    <template v-else>
      <div class="section-card">
        <div class="back-header" @click="selectedEquip = null; checkItems = []"><left-outlined /> 返回列表</div>
        <div class="equip-info">
          <div class="info-row"><span class="label">设备：</span><span>{{ currentEquip.name }}</span></div>
          <div class="info-row"><span class="label">类型：</span><span>{{ currentEquip.type }}</span></div>
        </div>
      </div>
      <div class="section-card" v-if="checkItems.length > 0">
        <div class="section-title">保养项目 ({{ checkItems.length }})</div>
        <div v-for="(item, idx) in checkItems" :key="idx" class="check-item">
          <div class="item-header"><span class="item-name">{{ item.name }}</span></div>
          <div class="item-actions">
            <a-button :class="{ 'btn-pass-active': item.result === 'PASS', 'btn-pass': item.result !== 'PASS' }" size="large" style="flex:1;height:44px;font-weight:600" @click="item.result = 'PASS'"><check-circle-outlined /> PASS</a-button>
            <a-button :class="{ 'btn-ng-active': item.result === 'NG', 'btn-ng': item.result !== 'NG' }" size="large" style="flex:1;height:44px;font-weight:600" @click="item.result = 'NG'"><close-circle-outlined /> NG</a-button>
          </div>
          <a-input v-if="item.result === 'NG'" v-model:value="item.remark" placeholder="NG原因" size="small" style="margin-top:6px" />
        </div>
      </div>
      <div class="section-card" v-if="checkItems.length > 0">
        <div class="check-summary"><span>PASS: <b style="color:#52c41a">{{ passCount }}</b></span><span>NG: <b style="color:#ff4d4f">{{ ngCount }}</b></span><span>待检: <b style="color:#999">{{ pendingCount }}</b></span></div>
        <a-button type="primary" block size="large" :loading="submitting" :disabled="pendingCount > 0" @click="onSubmit" style="height:48px;font-size:16px"><check-circle-outlined /> 提交保养</a-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, CloseCircleOutlined, LeftOutlined } from '@ant-design/icons-vue'
import { getEquipmentList, getEquipmentMaintenanceList, createEquipmentMaintenance } from '@/api/modules/equipment'
import { getEquipmentMaintenanceDefList } from '@/api/modules/basic-data'

const equipList = ref([]); const maintRecordList = ref([]); const selectedEquip = ref(null)
const currentEquip = ref(null); const checkItems = ref([]); const submitting = ref(false)

const passCount = computed(() => checkItems.value.filter(i => i.result === 'PASS').length)
const ngCount = computed(() => checkItems.value.filter(i => i.result === 'NG').length)
const pendingCount = computed(() => checkItems.value.filter(i => !i.result).length)
const checkedEquipCodes = computed(() => new Set(maintRecordList.value.map(r => r.equipCode)))
const pendingList = computed(() => equipList.value.filter(e => e.status !== '已停机' && !checkedEquipCodes.value.has(e.code)))
const doneList = computed(() => maintRecordList.value)

function onSelectEquip(equip) { currentEquip.value = equip; selectedEquip.value = equip.code; loadCheckItems(equip.code) }
async function loadCheckItems(code) {
  checkItems.value = []
  const res = await getEquipmentMaintenanceDefList({ page: 1, pageSize: 999 })
  const config = (res.records || []).find(c => c.equipCode === code)
  checkItems.value = config ? config.maintenanceContent.split(',').map(n => ({ name: n.trim(), result: '', remark: '' })) : [{ name: '清洁设备', result: '', remark: '' }]
}
async function onSubmit() {
  if (checkItems.value.some(i => !i.result)) { message.warning('请完成所有保养项目'); return }
  submitting.value = true
  try {
    const ngItems = checkItems.value.filter(i => i.result === 'NG')
    await createEquipmentMaintenance({
      maintenanceNo: `BY${String(Date.now()).slice(-8)}`, equipCode: currentEquip.value.code,
      equipName: currentEquip.value.name, maintenanceType: '日常保养',
      maintenanceContent: checkItems.value.map(i => i.name).join(','),
      maintenanceTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: '已保养', remark: ngItems.map(i => `${i.name}:${i.remark}`).join('; '),
    })
    message.success('保养提交成功')
    selectedEquip.value = null; currentEquip.value = null; checkItems.value = []
    const res = await getEquipmentMaintenanceList({ page: 1, pageSize: 20 })
    maintRecordList.value = res.records || []
  } catch { message.error('提交失败') } finally { submitting.value = false }
}
onMounted(async () => {
  const [equipRes, maintRes] = await Promise.all([getEquipmentList({ page: 1, pageSize: 999 }), getEquipmentMaintenanceList({ page: 1, pageSize: 20 })])
  equipList.value = equipRes.records || []; maintRecordList.value = maintRes.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.back-header { font-size: 14px; color: #1890ff; cursor: pointer; margin-bottom: 12px; display: flex; align-items: center; gap: 4px; }
.equip-card { background: #fafafa; border-radius: 8px; padding: 12px; margin-bottom: 8px; cursor: pointer; border: 1px solid #f0f0f0; transition: all 0.2s; }
.equip-card:active { border-color: #1890ff; background: #f0f5ff; }
.equip-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
.equip-code { font-weight: 600; font-size: 13px; font-family: monospace; }
.equip-card-name { font-size: 13px; color: #333; }
.equip-card-meta { font-size: 12px; color: #999; margin-top: 2px; }
.equip-info { background: #f6f8fa; border-radius: 8px; padding: 10px 12px; margin-top: 10px; }
.info-row { font-size: 13px; line-height: 22px; }
.info-row .label { color: #999; }
.check-item { padding: 12px 0; border-bottom: 1px solid #f0f0f0; }
.check-item:last-child { border-bottom: none; }
.item-header { margin-bottom: 8px; }
.item-name { font-size: 14px; font-weight: 600; color: #333; }
.item-actions { display: flex; gap: 8px; }
.btn-pass { background: #f0f5ff; border: 1px solid #91caff; color: #1677ff; }
.btn-pass-active { background: #1677ff; border: 1px solid #1677ff; color: #fff; }
.btn-ng { background: #fff1f0; border: 1px solid #ffa39e; color: #ff4d4f; }
.btn-ng-active { background: #ff4d4f; border: 1px solid #ff4d4f; color: #fff; }
.check-summary { display: flex; gap: 16px; margin-bottom: 12px; font-size: 13px; color: #666; }
.record-item { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.record-item:last-child { border-bottom: none; }
.record-icon { font-size: 18px; flex-shrink: 0; }
.record-info { flex: 1; }
.record-title { font-size: 13px; font-weight: 500; color: #333; }
.record-meta { font-size: 12px; color: #999; margin-top: 2px; }
</style>
