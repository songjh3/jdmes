<template>
  <div class="mobile-page">
    <template v-if="!selectedMold">
      <div class="section-card">
        <div class="section-title">待保养模具 ({{ pendingList.length }})</div>
        <div v-if="pendingList.length === 0" style="text-align:center;padding:24px;color:#999">暂无待保养模具</div>
        <div v-for="m in pendingList" :key="m.code" class="equip-card" @click="onSelectMold(m)">
          <div class="equip-card-header">
            <span class="equip-code">{{ m.code }}</span>
            <a-tag :color="m.status === '待保养' ? 'orange' : 'success'" size="small">{{ m.status }}</a-tag>
          </div>
          <div class="equip-card-name">{{ m.name }}</div>
          <div class="equip-card-meta">{{ m.categoryName }} · {{ m.location }} · 已用{{ m.usedCount }}/{{ m.lifeLimit }}</div>
        </div>
      </div>
      
    </template>

    <template v-else>
      <div class="section-card">
        <div class="back-header" @click="selectedMold = null; maintainType = ''; checkItems = []"><left-outlined /> 返回列表</div>
        <div class="equip-info">
          <div class="info-row"><span class="label">模具：</span><span>{{ currentMold.name }}</span></div>
          <div class="info-row"><span class="label">分类：</span><span>{{ currentMold.categoryName }}</span></div>
          <div class="info-row"><span class="label">已用/寿命：</span><span>{{ currentMold.usedCount }}/{{ currentMold.lifeLimit }}</span></div>
        </div>
      </div>

      <div class="section-card">
        <div class="step-header"><span class="step-badge" :class="{ active: maintainType }">选择保养类型</span></div>
        <a-radio-group v-model:value="maintainType" button-style="solid" size="large" style="width:100%">
          <a-radio-button value="上机" style="flex:1;text-align:center">上机保养</a-radio-button>
          <a-radio-button value="下机" style="flex:1;text-align:center">下机保养</a-radio-button>
        </a-radio-group>
      </div>

      <div class="section-card" v-if="maintainType && checkItems.length > 0">
        <div class="section-title">保养项目 ({{ checkItems.length }})</div>
        <div v-for="(item, idx) in checkItems" :key="idx" class="check-item">
          <div class="item-header">
            <span class="item-name">{{ item.name }}</span>
            <a-tag :color="item.itemType === '上模点检' ? 'blue' : item.itemType === '下模点检' ? 'orange' : 'green'" size="small">{{ item.itemType }}</a-tag>
          </div>
          <div class="item-standard">{{ item.standard }}</div>
          <div class="item-actions">
            <a-button :class="{ 'btn-pass-active': item.result === 'PASS', 'btn-pass': item.result !== 'PASS' }" size="large" style="flex:1;height:44px;font-weight:600" @click="item.result = 'PASS'"><check-circle-outlined /> PASS</a-button>
            <a-button :class="{ 'btn-ng-active': item.result === 'NG', 'btn-ng': item.result !== 'NG' }" size="large" style="flex:1;height:44px;font-weight:600" @click="item.result = 'NG'"><close-circle-outlined /> NG</a-button>
          </div>
          <a-input v-if="item.result === 'NG'" v-model:value="item.remark" placeholder="NG原因" size="small" style="margin-top:6px" />
        </div>
      </div>

      <div class="section-card" v-if="maintainType">
        <div class="check-summary"><span>PASS: <b style="color:#52c41a">{{ passCount }}</b></span><span>NG: <b style="color:#ff4d4f">{{ ngCount }}</b></span><span>待检: <b style="color:#999">{{ pendingCount }}</b></span></div>
        <a-button type="primary" block size="large" :loading="submitting" :disabled="pendingCount > 0" @click="onSubmit" style="height:48px;font-size:16px"><check-circle-outlined /> 提交{{ maintainType }}保养</a-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { CheckCircleOutlined, CloseCircleOutlined, LeftOutlined, UpCircleOutlined, DownCircleOutlined } from '@ant-design/icons-vue'
import { getToolingList, createToolingRecord, getToolingRecordList, getMoldCheckMaintItemList } from '@/api/modules/basic-data'

const moldList = ref([]); const recordList = ref([]); const selectedMold = ref(null); const currentMold = ref(null)
const maintainType = ref(''); const checkItems = ref([]); const submitting = ref(false)

const passCount = computed(() => checkItems.value.filter(i => i.result === 'PASS').length)
const ngCount = computed(() => checkItems.value.filter(i => i.result === 'NG').length)
const pendingCount = computed(() => checkItems.value.filter(i => !i.result).length)
const checkedMoldCodes = computed(() => new Set(recordList.value.map(r => r.toolingCode)))
const pendingList = computed(() => moldList.value.filter(m => m.status === '待保养' || !checkedMoldCodes.value.has(m.code)))
const doneList = computed(() => recordList.value)

function onSelectMold(mold) { currentMold.value = mold; selectedMold.value = mold.code; maintainType.value = ''; checkItems.value = '' }
async function loadCheckItems() {
  if (!currentMold.value || !maintainType.value) return
  const res = await getMoldCheckMaintItemList({ page: 1, pageSize: 999 })
  const items = (res.records || []).filter(r => r.categoryNo === currentMold.value.categoryNo)
  checkItems.value = maintainType.value === '上机'
    ? items.filter(r => r.itemType === '上模点检' || r.itemType === '保养').map(r => ({ ...r, result: '', remark: '' }))
    : items.filter(r => r.itemType === '下模点检' || r.itemType === '保养').map(r => ({ ...r, result: '', remark: '' }))
  if (checkItems.value.length === 0) {
    checkItems.value = [{ name: maintainType.value === '上机' ? '模具状态确认' : '模具清洁存放', itemType: maintainType.value === '上机' ? '上模点检' : '保养', standard: maintainType.value === '上机' ? '模具完好、可投入使用' : '清洁干净、涂防锈油', result: '', remark: '' }]
  }
}
watch(maintainType, () => { if (maintainType.value) loadCheckItems() })

async function onSubmit() {
  if (checkItems.value.some(i => !i.result)) { message.warning('请完成所有保养项目'); return }
  submitting.value = true
  try {
    await createToolingRecord({
      toolingCode: currentMold.value.code, toolingName: currentMold.value.name,
      action: maintainType.value === '上机' ? '上机' : '下机',
      line: currentMold.value.location,
      checkResult: ngCount.value > 0 ? '异常' : '正常',
      maintainItems: checkItems.value.map(i => i.name).join(','),
      remark: checkItems.value.filter(i => i.result === 'NG').map(i => `${i.name}:${i.remark}`).join('; '),
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    })
    message.success(`${maintainType.value}保养提交成功`)
    selectedMold.value = null; currentMold.value = null; maintainType.value = ''; checkItems.value = []
    const res = await getToolingRecordList({ page: 1, pageSize: 20 })
    recordList.value = res.records || []
  } catch { message.error('提交失败') } finally { submitting.value = false }
}
onMounted(async () => {
  const [moldRes, recordRes] = await Promise.all([getToolingList({ page: 1, pageSize: 999 }), getToolingRecordList({ page: 1, pageSize: 20 })])
  moldList.value = moldRes.records || []; recordList.value = recordRes.records || []
})
</script>

<style scoped>
.mobile-page { display: flex; flex-direction: column; gap: 12px; }
.section-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.back-header { font-size: 14px; color: #1890ff; cursor: pointer; margin-bottom: 12px; display: flex; align-items: center; gap: 4px; }
.step-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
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
.item-header { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
.item-name { font-size: 14px; font-weight: 600; color: #333; }
.item-standard { font-size: 12px; color: #999; margin-bottom: 6px; }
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
