<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模具编号"><a-input v-model:value="query.code" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="[{label:'全部',value:''},{label:'已上机',value:'已上机'},{label:'已下机',value:'已下机'}]" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增记录</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'action'">
            <a-button type="link" size="small" @click="onView(record)">查看</a-button>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 上下机详情弹窗 -->
    <a-modal v-model:open="detailVisible" title="上机/下机详情" :footer="null" width="700">
      <template v-if="detailData">
        <table class="report-table">
          <thead>
            <tr>
              <th style="width:100px">模具编号</th>
              <th style="width:140px">模具名称</th>
              <th style="width:70px">操作类型</th>
              <th style="width:100px">产线/设备</th>
              <th style="width:70px">操作人</th>
              <th>操作时间</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ detailData.toolingCode }}</td>
              <td>{{ detailData.toolingName }}</td>
              <td><a-tag :color="detailData.action === '上机' ? 'blue' : 'orange'">{{ detailData.action }}</a-tag></td>
              <td>{{ detailData.line || '-' }}</td>
              <td>{{ detailData.operator }}</td>
              <td>{{ detailData.createTime }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </a-modal>
    <a-modal v-model:open="showModal" title="上机/下机记录" @ok="onSubmit" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="模具编号"><a-input v-model:value="formData.toolingCode" /></a-form-item>
        <a-form-item label="操作类型"><a-select v-model:value="formData.action" :options="[{label:'上机',value:'上机'},{label:'下机',value:'下机'}]" /></a-form-item>
        <a-form-item label="产线/设备"><a-input v-model:value="formData.line" /></a-form-item>
        <a-form-item label="操作人"><a-input v-model:value="formData.operator" /></a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getToolingRecordList, createToolingRecord } from '@/api/modules/basic-data'
const query = reactive({ code: '', status: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getToolingRecordList)
const showModal = ref(false); const submitting = ref(false); const formData = reactive({})
const detailVisible = ref(false)
const detailData = ref(null)
const columns = [
  { title: '模具编号', dataIndex: 'toolingCode', width: 120 }, { title: '模具名称', dataIndex: 'toolingName', width: 160 },
  { title: '操作类型', dataIndex: 'action', width: 80 }, { title: '产线/设备', dataIndex: 'line', width: 130 },
  { title: '操作人', dataIndex: 'operator', width: 90 }, { title: '操作时间', dataIndex: 'createTime', width: 170 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
function onView(record) { detailData.value = record; detailVisible.value = true }
function onAdd() { Object.keys(formData).forEach(k=>delete formData[k]); showModal.value = true }
async function onSubmit() { submitting.value = true; try { await createToolingRecord({...formData,createTime:new Date().toISOString().replace('T',' ').substring(0,19)}); message.success('保存成功'); showModal.value = false; onRefresh() } catch {} finally { submitting.value = false } }
onRefresh()
</script>