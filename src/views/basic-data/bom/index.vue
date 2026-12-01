<template>
  <div class="page-container">
    <SearchPanel @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="BOM编号"><a-input v-model:value="query.bomNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="物料名称"><a-input v-model:value="query.materialName" placeholder="请输入名称" allow-clear /></a-form-item>
      <template #actions><a-button type="primary" @click="onAdd">新增BOM</a-button></template>
    </SearchPanel>
    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" :row-key="(r) => r.id" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'action'"><a-button type="link" size="small" @click="onShowDetail(record)">详情</a-button></template>
        </template>
      </AppTable>
    </a-card>

    <a-modal class="std-modal" v-model:open="showModal" :title="editId ? '编辑BOM' : '新增BOM'" @ok="onSubmit" :confirm-loading="submitting" :width="700">
      <a-form layout="vertical">
        <div class="std-section-title">基础信息</div>
        <a-form-item label="BOM编号"><a-input v-model:value="formData.bomNo" disabled /></a-form-item>
        <a-form-item label="成品物料" :rules="[{ required: true }]"><a-input v-model:value="formData.productName" placeholder="请输入成品物料名称" /></a-form-item>
        <a-form-item label="物料编码"><a-input v-model:value="formData.productNo" placeholder="请输入成品物料编码" /></a-form-item>

        <div class="std-section-title with-divider">子件清单</div>
        <div class="std-detail-box">
          <div class="std-detail-actions">
            <a-button type="primary" size="small" @click="formData.items.push({ id: Date.now(), materialNo: '', materialName: '', qty: 1 })"><plus-outlined /> 添加子件</a-button>
          </div>
          <a-table :data-source="formData.items || []" :columns="itemColumns" row-key="id" :pagination="false" size="small" class="std-detail-table">
            <template #bodyCell="{ column, index }">
              <template v-if="column.dataIndex === 'materialNo'"><a-input v-model:value="formData.items[index].materialNo" size="small" /></template>
              <template v-if="column.dataIndex === 'materialName'"><a-input v-model:value="formData.items[index].materialName" size="small" /></template>
              <template v-if="column.dataIndex === 'qty'"><a-input-number v-model:value="formData.items[index].qty" size="small" :min="1" style="width: 80px" /></template>
              <template v-if="column.dataIndex === 'action'"><a-button type="link" danger size="small" @click="formData.items.splice(index, 1)">删除</a-button></template>
            </template>
          </a-table>
        </div>
      </a-form>
    </a-modal>

    <!-- BOM详情树弹窗 -->
    <a-modal v-model:open="detailVisible" :title="`BOM详情 - ${detailData?.bomNo || ''}`" :footer="null" :width="900">
      <template v-if="detailData">
        <a-descriptions :column="3" size="small" bordered style="margin-bottom:16px">
          <a-descriptions-item label="成品物料">{{ detailData.productName }}</a-descriptions-item>
          <a-descriptions-item label="物料编码">{{ detailData.productNo }}</a-descriptions-item>
          <a-descriptions-item label="版本">{{ detailData.version }}</a-descriptions-item>
        </a-descriptions>
        <a-tree :tree-data="bomTreeData" default-expand-all :show-line="true" style="background:#fafafa;padding:12px;border-radius:6px">
          <template #title="{ title }">
            <span style="font-size:13px">
              <a-tag color="blue" style="font-size:11px;line-height:18px;margin-right:6px">{{ title.code }}</a-tag>
              {{ title.name }}
              <span style="color:#999;margin-left:4px">× {{ title.qty }}</span>
            </span>
          </template>
        </a-tree>
      </template>
    </a-modal>
  </div>
</template>
<script setup >
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getBomList, createBom, updateBom } from '@/api/modules/basic-data'
const query = reactive({ bomNo: '', materialName: '' })
const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getBomList)
const showModal = ref(false); const submitting = ref(false); const editId = ref(null)
const formData = reactive({ items: [] })
const detailVisible = ref(false); const detailData = ref(null); const bomTreeData = ref([])

const columns = [
  { title: 'BOM编号', dataIndex: 'bomNo', width: 150 }, { title: '成品物料', dataIndex: 'productName', width: 200 },
  { title: '物料编码', dataIndex: 'productNo', width: 150 }, { title: '子件数量', dataIndex: 'itemCount', width: 80 },
  { title: '版本', dataIndex: 'version', width: 80 }, { title: '状态', dataIndex: 'status', width: 80 },
  { title: '操作', dataIndex: 'action', width: 80, fixed: 'right' },
]
const itemColumns = [
  { title: '物料编码', dataIndex: 'materialNo', width: 150 }, { title: '物料名称', dataIndex: 'materialName', width: 200 },
  { title: '用量', dataIndex: 'qty', width: 80 }, { title: '操作', dataIndex: 'action', width: 80 },
]

function buildBomTree(record, depth = 0) {
  const items = record.items || []
  if (depth >= 3 || items.length === 0) return []
  return items.map((item) => {
    const childRecord = tableData.value.find((r) => r.productNo === item.materialNo)
    const children = childRecord ? buildBomTree(childRecord, depth + 1) : []
    return {
      title: { code: item.materialNo, name: item.materialName, qty: item.qty },
      key: `${record.id}-${item.materialNo}`,
      children,
    }
  })
}

function onShowDetail(record) {
  detailData.value = record
  const topLevel = (record.items || []).map((item) => {
    const childRecord = tableData.value.find((r) => r.productNo === item.materialNo)
    const children = childRecord ? buildBomTree(childRecord, 1) : []
    return {
      title: { code: item.materialNo, name: item.materialName, qty: item.qty },
      key: `${record.id}-${item.materialNo}`,
      children,
    }
  })
  bomTreeData.value = topLevel
  detailVisible.value = true
}

function onAdd() { editId.value = null; formData.bomNo = `BOM${String(Date.now()).slice(-6)}`; formData.items = []; showModal.value = true }
function onEdit(record) { editId.value = record.id; Object.assign(formData, record); showModal.value = true }
async function onSubmit() { submitting.value = true; try { editId.value ? await updateBom(editId.value, formData) : await createBom(formData); message.success('保存成功'); showModal.value = false; onRefresh() } catch {} finally { submitting.value = false } }
onRefresh()
</script>