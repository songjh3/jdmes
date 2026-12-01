<template>
  <a-modal
    :open="open"
    :width="width"
    :footer="null"
    :body-style="{ padding: 0 }"
    :mask-closable="false"
    @cancel="emit('cancel')"
  >
    <template #title>
      <div class="qr-header">
        <span class="qr-title">{{ title }}</span>
        <span v-if="billNo" class="qr-bill">{{ billNo }}</span>
      </div>
    </template>

    <div v-if="info.length" class="qr-info">
      <span v-for="(it, i) in info" :key="i" class="qr-info-item">
        <span class="qr-info-label">{{ it.label }}</span>
        <span class="qr-info-value">{{ it.value }}</span>
      </span>
    </div>

    <div class="qr-table-wrap">
      <table class="qr-table">
        <thead>
          <tr>
            <th rowspan="2" class="qr-th qr-th--left" style="min-width:88px">检验项目</th>
            <th rowspan="2" class="qr-th" style="width:46px">标识</th>
            <th rowspan="2" class="qr-th qr-th--left" style="min-width:112px">技术要求</th>
            <th rowspan="2" class="qr-th" style="width:42px">下限</th>
            <th rowspan="2" class="qr-th" style="width:42px">上限</th>
            <th colspan="8" class="qr-th qr-th--group">样本检验区 · {{ sampleCount }} 样本</th>
            <th rowspan="2" class="qr-th" style="width:48px">不良数</th>
            <th rowspan="2" class="qr-th qr-th--left" style="min-width:74px">备注</th>
          </tr>
          <tr>
            <th v-for="n in sampleCount" :key="'h' + n" class="qr-th qr-th--sample">{{ n }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, idx) in items" :key="idx" :class="idx % 2 ? 'qr-row--alt' : ''">
            <td class="qr-td qr-td--project">{{ item.project }}</td>
            <td class="qr-td qr-td--center">
              <a-tag :color="item.type === '定量' ? 'purple' : 'orange'" class="qr-type-tag">{{ item.type }}</a-tag>
            </td>
            <td class="qr-td qr-td--standard">{{ item.standard }}</td>
            <td class="qr-td qr-td--center">{{ item.lowerLimit || '-' }}</td>
            <td class="qr-td qr-td--center">{{ item.upperLimit || '-' }}</td>
            <td
              v-for="n in sampleCount"
              :key="n"
              class="qr-td qr-td--center qr-td--sample"
              :class="n === 1 ? 'qr-td--sample-first' : ''"
            >
              <template v-if="mode === 'fill'">
                <a-select
                  v-if="item.type === '定性'"
                  v-model:value="item.samples[n - 1]"
                  size="small"
                  class="qr-select"
                  placeholder="--"
                >
                  <a-select-option value="PASS">PASS</a-select-option>
                  <a-select-option value="NG">NG</a-select-option>
                </a-select>
                <a-input
                  v-else
                  v-model:value="item.samples[n - 1]"
                  size="small"
                  class="qr-input"
                  :class="isOos(item.samples[n - 1], item.lowerLimit, item.upperLimit) ? 'qr-oos-input' : ''"
                  placeholder="--"
                />
              </template>
              <template v-else>
                <span
                  v-if="item.type === '定性'"
                  class="qr-pill"
                  :class="item.samples?.[n - 1] === 'NG' ? 'qr-pill--ng' : item.samples?.[n - 1] === 'PASS' ? 'qr-pill--pass' : ''"
                >{{ item.samples?.[n - 1] || '-' }}</span>
                <span
                  v-else
                  class="qr-pill qr-pill--num"
                  :class="isOos(item.samples?.[n - 1], item.lowerLimit, item.upperLimit) ? 'qr-pill--oos' : ''"
                >{{ item.samples?.[n - 1] || '-' }}</span>
              </template>
            </td>
            <td class="qr-td qr-td--center">
              <a-input-number v-if="mode === 'fill'" v-model:value="item.defectCount" :min="0" size="small" class="qr-number" />
              <span v-else>{{ item.defectCount || 0 }}</span>
            </td>
            <td class="qr-td qr-td--remark">
              <a-input v-if="mode === 'fill'" v-model:value="item.remark" size="small" class="qr-remark-input" placeholder="--" />
              <span v-else :class="itemHasIssue(item) ? 'qr-remark--alert' : ''">{{ item.remark || '-' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="qr-stats">
      <span class="qr-stat"><span class="qr-stat-label">样本总数</span><b>{{ stats.total }}</b></span>
      <span class="qr-stat"><span class="qr-stat-label">已填写</span><b>{{ stats.filled }}</b></span>
      <span class="qr-stat qr-stat--danger"><span class="qr-stat-label">NG</span><b>{{ stats.ng }}</b></span>
      <span class="qr-stat qr-stat--danger"><span class="qr-stat-label">超标</span><b>{{ stats.oos }}</b></span>
      <span class="qr-stat"><span class="qr-stat-label">不良数合计</span><b>{{ stats.defect }}</b></span>
      <span class="qr-verdict" :class="stats.verdict === '合格' ? 'qr-verdict--ok' : 'qr-verdict--ng'">
        {{ mode === 'fill' ? '实时判定' : '判定结果' }}：{{ stats.verdict }}
      </span>
    </div>

    <div class="qr-footer">
      <a-button @click="emit('cancel')">{{ mode === 'fill' ? '取消' : '关闭' }}</a-button>
      <a-button v-if="mode === 'fill'" type="primary" :loading="submitting" @click="emit('ok')">保存报告</a-button>
    </div>
  </a-modal>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  mode: { type: String, default: 'fill' },
  title: { type: String, default: '' },
  billNo: { type: String, default: '' },
  info: { type: Array, default: () => [] },
  items: { type: Array, default: () => [] },
  sampleCount: { type: Number, default: 8 },
  width: { type: [String, Number], default: '95%' },
  submitting: { type: Boolean, default: false },
})
const emit = defineEmits(['ok', 'cancel'])

function parseSpecNum(raw) {
  const s = String(raw ?? '').trim()
  if (!s || s === '-') return null
  const n = parseFloat(s.replace(/[≥≤<>]/g, '').trim())
  return isNaN(n) ? null : n
}
function isOos(value, specMin, specMax) {
  if (value === undefined || value === null || String(value).trim() === '') return false
  const num = parseFloat(value)
  if (isNaN(num)) return false
  const min = parseSpecNum(specMin)
  const max = parseSpecNum(specMax)
  if (min !== null && num < min) return true
  if (max !== null && num > max) return true
  return false
}
function itemHasIssue(item) {
  return item.samples?.some((v, i) => item.type === '定性'
    ? v === 'NG'
    : isOos(v, item.lowerLimit, item.upperLimit)) || false
}

const stats = computed(() => {
  let filled = 0
  let ng = 0
  let oos = 0
  let defect = 0
  for (const item of props.items || []) {
    defect += Number(item.defectCount) || 0
    const samples = item.samples || []
    for (let n = 0; n < props.sampleCount; n++) {
      const v = samples[n]
      if (v === undefined || v === null || String(v).trim() === '') continue
      filled++
      if (item.type === '定性') {
        if (v === 'NG') ng++
      } else if (isOos(v, item.lowerLimit, item.upperLimit)) {
        oos++
      }
    }
  }
  return {
    total: (props.items?.length || 0) * props.sampleCount,
    filled,
    ng,
    oos,
    defect,
    verdict: (ng + oos) > 0 ? '不合格' : '合格',
  }
})
</script>

<style scoped>
.qr-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-right: 8px; }
.qr-title { font-size: 16px; font-weight: 600; color: #1f2937; }
.qr-bill { font-size: 13px; color: #8c8c8c; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }

.qr-info { display: flex; flex-wrap: wrap; gap: 8px 22px; padding: 11px 20px; background: #fafafa; border-bottom: 1px solid #f0f0f0; font-size: 12px; }
.qr-info-item { white-space: nowrap; }
.qr-info-label { color: #8c8c8c; margin-right: 6px; }
.qr-info-value { color: #1f2937; font-weight: 500; }

.qr-table-wrap { overflow-x: auto; padding: 0 12px; }
.qr-table { width: 100%; min-width: 1080px; border-collapse: collapse; font-size: 12px; }
.qr-table th, .qr-table td { padding: 7px 6px; border-bottom: 1px solid #f0f0f0; white-space: nowrap; }
.qr-th { background: #fafafa; font-weight: 600; color: #595959; text-align: center; }
.qr-th--left { text-align: left; }
.qr-th--group { background: #e6f4ff; color: #0958d9; border-left: 1px solid #f0f0f0; }
.qr-th--sample { background: #fafafa; }
.qr-table tbody tr:hover { background: #f0f5ff; }
.qr-table tbody tr.qr-row--alt { background: #fcfcfd; }
.qr-table tbody tr.qr-row--alt:hover { background: #f0f5ff; }
.qr-td--center { text-align: center; }
.qr-td--project { font-weight: 500; color: #1f2937; text-align: left; }
.qr-td--standard { color: #8c8c8c; text-align: left; }
.qr-td--remark { text-align: left; }
.qr-td--sample-first { border-left: 1px solid #f0f0f0; }
.qr-remark--alert { color: #ff4d4f; }
:deep(.qr-type-tag) { margin: 0; font-size: 11px; }
:deep(.qr-select) { width: 72px; }
:deep(.qr-input) { width: 70px; }
:deep(.qr-number) { width: 54px; }
:deep(.qr-remark-input) { width: 84px; }
:deep(.qr-oos-input) { color: #ff4d4f; border-color: #ff7875; background: #fff2f0; }

.qr-pill { display: inline-block; min-width: 34px; text-align: center; font-size: 11px; padding: 2px 7px; border-radius: 10px; background: transparent; }
.qr-pill--pass { background: #f6ffed; color: #52c41a; font-weight: 600; }
.qr-pill--ng { background: #fff2f0; color: #ff4d4f; font-weight: 600; }
.qr-pill--num { background: #f5f5f5; color: #595959; }
.qr-pill--oos { background: #fff2f0; color: #ff4d4f; font-weight: 600; }

.qr-stats { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; padding: 12px 20px; background: #fafafa; border-top: 1px solid #f0f0f0; font-size: 12px; }
.qr-stat { color: #8c8c8c; }
.qr-stat b { color: #1f2937; font-weight: 600; margin-left: 4px; }
.qr-stat--danger, .qr-stat--danger b { color: #ff4d4f; }
.qr-verdict { margin-left: auto; font-size: 12px; font-weight: 600; padding: 3px 12px; border-radius: 12px; }
.qr-verdict--ok { background: #f6ffed; color: #52c41a; }
.qr-verdict--ng { background: #fff2f0; color: #ff4d4f; }

.qr-footer { display: flex; justify-content: flex-end; gap: 10px; padding: 12px 20px; border-top: 1px solid #f0f0f0; }
</style>
