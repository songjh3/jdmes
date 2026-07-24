<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="设备编码"><a-input v-model:value="query.equipCode" placeholder="请输入设备编码" allow-clear /></a-form-item>
      <a-form-item label="设备名称"><a-input v-model:value="query.equipName" placeholder="请输入设备名称" allow-clear /></a-form-item>
      <a-form-item label="巡检状态"><a-select v-model:value="query.status" placeholder="全部" style="width: 120px" :options="checkStatusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增巡检</a-button>
        <a-button>导出</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'result'">
            <a-tag :color="record.result === '正常' ? 'success' : 'error'">{{ record.result }}</a-tag>
          </template>
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'">
            <a-button type="link" size="small" @click="onView(record)">查看</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showAdd" title="新增设备巡检" @ok="onAddSubmit" :confirm-loading="submitting" width="600" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-form-item label="选择设备" :rules="[{ required: true }]">
          <a-select v-model:value="formData.equipCode" :options="equipOptions" placeholder="请选择设备" @change="onEquipChange" show-search />
        </a-form-item>
        <div v-if="currentEquipInfo" class="equip-info-bar">
          <span>{{ currentEquipInfo.name }}</span>
          <a-tag color="blue" size="small">{{ currentEquipInfo.type }}</a-tag>
          <a-tag size="small">{{ currentEquipInfo.workshop }}</a-tag>
        </div>
        <a-form-item label="巡检类型">
          <a-select v-model:value="formData.patrolType" :options="[{label:'定期巡检',value:'定期巡检'},{label:'专项巡检',value:'专项巡检'}]" placeholder="请选择" />
        </a-form-item>
        <a-divider v-if="checkItems.length > 0">巡检项目（逐项PASS/NG）</a-divider>
        <div v-for="(item, idx) in checkItems" :key="idx" class="check-item-row">
          <div class="check-item-header">
            <span class="check-item-name">{{ idx + 1 }}. {{ item.name }}</span>
          </div>
          <a-radio-group v-model:value="item.result" size="large">
            <a-radio-button value="正常" style="color:#52c41a">PASS</a-radio-button>
            <a-radio-button value="异常" style="color:#ff4d4f">NG</a-radio-button>
          </a-radio-group>
          <a-input v-if="item.result === '异常'" v-model:value="item.remark" placeholder="NG原因" size="small" style="margin-top:6px" />
        </div>
        <a-empty v-if="!formData.equipCode" description="请先选择设备" style="margin:20px 0" />
      </a-form>
    </a-modal>

    <!-- 巡检详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="巡检详情" :footer="null" width="700">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="巡检单号" :span="2">{{ detailData.patrolNo }}</a-descriptions-item>
          <a-descriptions-item label="状态"><StatusTag :status="detailData.status" /></a-descriptions-item>
        </a-descriptions>
        <table class="report-table">
          <thead>
            <tr>
              <th style="width:80px">设备编码</th>
              <th style="width:120px">设备名称</th>
              <th style="width:80px">巡检类型</th>
              <th style="width:160px">巡检内容</th>
              <th style="width:60px">结果</th>
              <th style="width:60px">巡检人</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ detailData.equipCode }}</td>
              <td>{{ detailData.equipName }}</td>
              <td>{{ detailData.patrolType }}</td>
              <td style="font-size:11px">{{ detailData.patrolContent }}</td>
              <td><a-tag :color="detailData.result === '正常' ? 'success' : 'error'">{{ detailData.result }}</a-tag></td>
              <td>{{ detailData.patroler }}</td>
              <td>{{ detailData.remark || '-' }}</td>
            </tr>
          </tbody>
        </table>
        <div style="margin-top:8px;font-size:12px;color:#999">巡检时间：{{ detailData.patrolTime }}</div>
      </template>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getEquipmentPatrolList, createEquipmentPatrol, getEquipmentList } from '@/api/modules/equipment'
import { getEquipmentPatrolConfigList } from '@/api/modules/basic-data'
import { CHECK_STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ equipCode: '', equipName: '', status: '' })
const checkStatusOptions = CHECK_STATUS_OPTIONS
const equipOptions = ref([])
const currentEquipInfo = ref(null)
const checkItems = ref([])
const showAdd = ref(false)
const submitting = ref(false)
const formData = reactive({ equipCode: '', patrolType: '定期巡检' })
const detailVisible = ref(false)
const detailData = ref(null)

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentPatrolList)

const columns = [
  { title: '巡检单号', dataIndex: 'patrolNo', width: 150 },
  { title: '设备编码', dataIndex: 'equipCode', width: 110 },
  { title: '设备名称', dataIndex: 'equipName', width: 130 },
  { title: '巡检类型', dataIndex: 'patrolType', width: 100 },
  { title: '巡检内容', dataIndex: 'patrolContent', width: 200 },
  { title: '结果', dataIndex: 'result', width: 80 },
  { title: '巡检人', dataIndex: 'patroler', width: 90 },
  { title: '巡检时间', dataIndex: 'patrolTime', width: 170 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

async function onEquipChange(code) {
  currentEquipInfo.value = equipOptions.value.find(e => e.value === code) ? { code, name: equipOptions.value.find(e => e.value === code)?.label } : null
  checkItems.value = []
  if (!code) return
  const res = await getEquipmentPatrolConfigList({ page: 1, pageSize: 999 })
  const config = (res.records || []).find(c => c.equipCode === code)
  if (config) {
    checkItems.value = config.patrolContent.split(',').map(name => ({ name: name.trim(), result: '', remark: '' }))
  } else {
    checkItems.value = [{ name: '运行状态', result: '', remark: '' }, { name: '异响检查', result: '', remark: '' }]
  }
}

function onAdd() {
  formData.equipCode = ''; formData.patrolType = '定期巡检'
  currentEquipInfo.value = null; checkItems.value = []
  showAdd.value = true
}

async function onAddSubmit() {
  if (!formData.equipCode) { message.warning('请选择设备'); return }
  if (checkItems.value.some(i => !i.result)) { message.warning('请完成所有巡检项目'); return }
  submitting.value = true
  try {
    const ngItems = checkItems.value.filter(i => i.result === '异常')
    await createEquipmentPatrol({
      patrolNo: `DEP${String(Date.now()).slice(-8)}`,
      equipCode: formData.equipCode,
      equipName: currentEquipInfo.value?.name || '',
      patrolType: formData.patrolType,
      patrolContent: checkItems.value.map(i => i.name).join(','),
      result: ngItems.length > 0 ? '异常' : '正常',
      patroler: '',
      patrolTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: '已完成',
      remark: ngItems.map(i => `${i.name}:${i.remark}`).join('; '),
    })
    message.success('巡检创建成功')
    showAdd.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

function onView(record) { detailData.value = record; detailVisible.value = true }

onMounted(async () => {
  const res = await getEquipmentList({ page: 1, pageSize: 999 })
  equipOptions.value = (res.records || []).map(r => ({ label: `${r.code} - ${r.name}`, value: r.code }))
})

onRefresh()
</script>

<style scoped>
.equip-info-bar { background: #f6f8fa; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
.check-item-row { padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
.check-item-row:last-child { border-bottom: none; }
.check-item-header { margin-bottom: 6px; }
.check-item-name { font-weight: 600; color: #333; margin-right: 8px; }
</style>
