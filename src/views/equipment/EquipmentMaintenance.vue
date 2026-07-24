<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="设备编码"><a-input v-model:value="query.equipCode" placeholder="请输入设备编码" allow-clear /></a-form-item>
      <a-form-item label="设备名称"><a-input v-model:value="query.equipName" placeholder="请输入设备名称" allow-clear /></a-form-item>
      <a-form-item label="保养类型"><a-select v-model:value="query.maintenanceType" placeholder="全部" style="width: 120px" :options="typeOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增保养</a-button>
        <a-button>导出</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><StatusTag :status="record.status" /></template>
          <template v-if="column.dataIndex === 'action'"><a-button type="link" size="small" @click="onView(record)">查看</a-button></template>
        </template>
      </AppTable>
    </a-card>

    <a-modal v-model:open="showAdd" title="新增设备保养" @ok="onAddSubmit" :confirm-loading="submitting" width="600" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-form-item label="选择设备" :rules="[{ required: true }]">
          <a-select v-model:value="formData.equipCode" :options="equipOptions" placeholder="请选择设备" @change="onEquipChange" show-search />
        </a-form-item>
        <div v-if="currentEquipInfo" class="equip-info-bar">
          <span>{{ currentEquipInfo.name }}</span>
          <a-tag color="blue" size="small">{{ currentEquipInfo.type }}</a-tag>
          <a-tag size="small">{{ currentEquipInfo.workshop }}</a-tag>
        </div>
        <a-form-item label="保养类型">
          <a-select v-model:value="formData.maintenanceType" :options="typeOptions.filter(o => o.value)" placeholder="请选择" />
        </a-form-item>
        <a-divider v-if="checkItems.length > 0">保养项目（逐项PASS/NG）</a-divider>
        <div v-for="(item, idx) in checkItems" :key="idx" class="check-item-row">
          <div class="check-item-header"><span class="check-item-name">{{ idx + 1 }}. {{ item.name }}</span></div>
          <a-radio-group v-model:value="item.result" size="large">
            <a-radio-button value="正常" style="color:#52c41a">PASS</a-radio-button>
            <a-radio-button value="异常" style="color:#ff4d4f">NG</a-radio-button>
          </a-radio-group>
          <a-input v-if="item.result === '异常'" v-model:value="item.remark" placeholder="NG原因" size="small" style="margin-top:6px" />
        </div>
        <a-empty v-if="!formData.equipCode" description="请先选择设备" style="margin:20px 0" />
      </a-form>
    </a-modal>

    <!-- 保养详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="保养详情" :footer="null" width="900">
      <template v-if="detailData">
        <a-descriptions :column="4" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="保养单号" :span="2">{{ detailData.maintenanceNo }}</a-descriptions-item>
          <a-descriptions-item label="设备编码">{{ detailData.equipCode }}</a-descriptions-item>
          <a-descriptions-item label="设备名称">{{ detailData.equipName }}</a-descriptions-item>
          <a-descriptions-item label="保养类型">{{ detailData.maintenanceType }}</a-descriptions-item>
          <a-descriptions-item label="状态"><StatusTag :status="detailData.status" /></a-descriptions-item>
        </a-descriptions>
        <table class="report-table">
          <thead>
            <tr>
              <th style="width:40px">序号</th>
              <th style="min-width:110px">检验项目</th>
              <th style="min-width:120px">检验标准</th>
              <th style="width:90px">检验结论</th>
              <th style="width:80px">检验人</th>
              <th style="width:150px">检验时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in detailData.items" :key="idx">
              <td style="text-align:center">{{ idx + 1 }}</td>
              <td>{{ item.project }}</td>
              <td style="font-size:12px">{{ item.standard }}</td>
              <td><a-tag :color="item.result === '正常' ? 'success' : 'error'">{{ item.result === '正常' ? 'PASS' : 'NG' }}</a-tag></td>
              <td>{{ item.checker || '-' }}</td>
              <td>{{ item.checkTime || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import StatusTag from '@/components/StatusTag.vue'
import { useTableData } from '@/composables/useTableData'
import { getEquipmentMaintenanceList, createEquipmentMaintenance, getEquipmentList } from '@/api/modules/equipment'
import { getEquipmentMaintenanceDefList } from '@/api/modules/basic-data'

const query = reactive({ equipCode: '', equipName: '', maintenanceType: '' })
const typeOptions = [
  { label: '全部', value: '' }, { label: '日常保养', value: '日常保养' },
  { label: '一级保养', value: '一级保养' }, { label: '二级保养', value: '二级保养' },
]
const equipOptions = ref([])
const currentEquipInfo = ref(null)
const checkItems = ref([])
const showAdd = ref(false)
const submitting = ref(false)
const formData = reactive({ equipCode: '', maintenanceType: '日常保养' })
const detailVisible = ref(false)
const detailData = ref(null)

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEquipmentMaintenanceList)

const columns = [
  { title: '保养单号', dataIndex: 'maintenanceNo', width: 150 },
  { title: '设备编码', dataIndex: 'equipCode', width: 110 },
  { title: '设备名称', dataIndex: 'equipName', width: 130 },
  { title: '保养类型', dataIndex: 'maintenanceType', width: 100 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]

async function onEquipChange(code) {
  currentEquipInfo.value = equipOptions.value.find(e => e.value === code) ? { code, name: equipOptions.value.find(e => e.value === code)?.label } : null
  checkItems.value = []
  if (!code) return
  const res = await getEquipmentMaintenanceDefList({ page: 1, pageSize: 999 })
  const config = (res.records || []).find(c => c.equipCode === code)
  if (config) {
    checkItems.value = config.maintenanceContent.split(',').map(name => ({ name: name.trim(), result: '', remark: '' }))
  } else {
    checkItems.value = [{ name: '清洁设备', result: '', remark: '' }, { name: '润滑保养', result: '', remark: '' }]
  }
}

function onAdd() {
  formData.equipCode = ''; formData.maintenanceType = '日常保养'
  currentEquipInfo.value = null; checkItems.value = []
  showAdd.value = true
}

async function onAddSubmit() {
  if (!formData.equipCode) { message.warning('请选择设备'); return }
  if (checkItems.value.some(i => !i.result)) { message.warning('请完成所有保养项目'); return }
  submitting.value = true
  try {
    const ngItems = checkItems.value.filter(i => i.result === '异常')
    await createEquipmentMaintenance({
      maintenanceNo: `BY${String(Date.now()).slice(-8)}`,
      equipCode: formData.equipCode,
      equipName: currentEquipInfo.value?.name || '',
      maintenanceType: formData.maintenanceType,
      maintenanceContent: checkItems.value.map(i => i.name).join(','),
      maintenanceTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: '已保养',
      remark: ngItems.map(i => `${i.name}:${i.remark}`).join('; '),
    })
    message.success('保养创建成功')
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
.report-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 12px; border-radius: 6px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
.report-table th { background: #f0f5ff; color: #1a1a1a; font-weight: 600; padding: 8px 10px; border-bottom: 2px solid #d6e4ff; text-align: center; font-size: 12px; }
.report-table td { padding: 8px 10px; border-bottom: 1px solid #f0f0f0; text-align: center; color: #333; }
.report-table tbody tr:last-child td { border-bottom: none; }
.report-table tbody tr:hover td { background: #f5f5ff; }
.equip-info-bar { background: #f6f8fa; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
.check-item-row { padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
.check-item-row:last-child { border-bottom: none; }
.check-item-header { margin-bottom: 6px; }
.check-item-name { font-weight: 600; color: #333; }
</style>
