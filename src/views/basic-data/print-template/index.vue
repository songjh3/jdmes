<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="模板名称"><a-input v-model:value="query.name" placeholder="请输入模板名称" allow-clear /></a-form-item>
      <a-form-item label="模板类别"><a-select v-model:value="query.category" placeholder="全部" style="width:160px" :options="categoryOptions" allow-clear /></a-form-item>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onPreview(record)">预览</a-button>
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getPrintTemplateList } from '@/api/modules/basic-data'

const router = useRouter()
const query = reactive({ name: '', category: '' })
const categoryOptions = [
  { label: '全部', value: '' },
  { label: '总装成品模板', value: '总装成品模板' },
  { label: '前工序完工流转卡', value: '前工序完工流转卡' },
]

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getPrintTemplateList)

const columns = [
  { title: '模板编号', dataIndex: 'code', width: 120 },
  { title: '模板名称', dataIndex: 'name', width: 180 },
  { title: '模板类别', dataIndex: 'category', width: 140 },
  { title: '适用场景', dataIndex: 'scene', width: 200 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 130, fixed: 'right' },
]

function onPreview(record) {
  if (record.category === '总装成品模板') {
    router.push('/basic-data/print-template/preview-assembly')
  } else {
    router.push('/basic-data/print-template/preview-preprocess')
  }
}

function onEdit(record) {
  message.info('模板编辑功能开发中')
}

onRefresh()
</script>
