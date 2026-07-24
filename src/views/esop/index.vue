<template>
  <div class="page-container">
    <SearchPanel :search-model="query" @search="onSearch" @reset="onRefresh" @refresh="onRefresh">
      <a-form-item label="SOP编号"><a-input v-model:value="query.docNo" placeholder="请输入编号" allow-clear /></a-form-item>
      <a-form-item label="产线"><a-select v-model:value="query.line" placeholder="请选择产线" :options="[{label:'全部',value:''},...lineOptions]" style="width:140px" allow-clear /></a-form-item>
      <a-form-item label="工序名称"><a-select v-model:value="query.process" placeholder="请选择工序" :options="[{label:'全部',value:''},...allProcessOptions]" style="width:150px" allow-clear /></a-form-item>
      <a-form-item label="产品"><a-select v-model:value="query.productNo" placeholder="请选择产品" :options="[{label:'全部',value:''},...productOptions]" style="width:250px" allow-clear show-search /></a-form-item>
      <a-form-item label="状态"><a-select v-model:value="query.status" placeholder="全部" style="width:120px" :options="statusOptions" allow-clear /></a-form-item>
      <template #actions>
        <a-button type="primary" @click="onAdd">新增SOP</a-button>
      </template>
    </SearchPanel>

    <a-card class="table-card" :bordered="false">
      <AppTable :data-source="tableData" :columns="columns" :loading="loading" :pagination="pagination" @change="onPageChange">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'status'"><a-tag :color="record.status === '启用' ? 'success' : 'default'">{{ record.status }}</a-tag></template>
          <template v-if="column.dataIndex === 'productNo'"><span>{{ record.productNo || '通用' }}</span></template>
          <template v-if="column.dataIndex === 'fileCount'">
            <a-badge :count="getAttachedFiles(record).length" :number-style="{ backgroundColor: getAttachedFiles(record).length > 0 ? '#1890ff' : '#d9d9d9' }">
              <template #overflow-count>99+</template>
            </a-badge>
          </template>
          <template v-if="column.dataIndex === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="onView(record)">查看</a-button>
              <a-button type="link" size="small" @click="onEdit(record)">编辑</a-button>
              <a-button type="link" size="small" @click="onDelete(record.id)">删除</a-button>
            </a-space>
          </template>
        </template>
      </AppTable>
    </a-card>

    <!-- 新增/编辑弹窗 -->
    <a-modal v-model:open="showModal" :title="editId ? '编辑SOP' : '新增SOP'" @ok="onSubmit" :confirm-loading="submitting" width="750" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12"><a-form-item label="SOP编号"><a-input v-model:value="formData.docNo" disabled /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="版本号"><a-input v-model:value="formData.version" /></a-form-item></a-col>
        </a-row>

        <!-- 引导式选择 -->
        <div class="guide-section">
          <div class="guide-title"><ordered-list-outlined /><span>工位定位（按顺序选择）</span></div>
          <div class="guide-step" :class="{ active: formData._line, done: formData._line }">
            <div class="step-badge">1</div>
            <div class="step-body">
              <div class="step-label">选择产线</div>
              <a-select v-model:value="formData._line" placeholder="第一步：选择产线" :options="lineOptions" size="large" style="width:100%" @change="onLineChange" />
            </div>
          </div>
          <div class="guide-step" :class="{ active: formData._line && formData.process, done: formData.process, disabled: !formData._line }">
            <div class="step-badge">2</div>
            <div class="step-body">
              <div class="step-label">选择工序 <span v-if="formData._line" class="step-hint">（该产线可用工序）</span></div>
              <a-select v-model:value="formData.process" placeholder="第二步：选择工序" :options="lineProcessOptions" :disabled="!formData._line" size="large" style="width:100%" show-search @change="onProcessChange" />
            </div>
          </div>
          <div class="guide-step" :class="{ active: formData.workstation, done: formData.workstation, disabled: !formData.process }">
            <div class="step-badge">3</div>
            <div class="step-body">
              <div class="step-label">选择工位 <span v-if="formData.process" class="step-hint">（该工序对应工位）</span></div>
              <a-select v-model:value="formData.workstation" placeholder="第三步：选择工位" :options="guideWorkstationOptions" :disabled="!formData.process" size="large" style="width:100%" show-search />
            </div>
          </div>
        </div>

        <!-- 适用产品 -->
        <a-form-item label="适用产品" style="margin-top:16px">
          <a-select v-model:value="formData.productNo" placeholder="留空 = 通用（适用于所有产品）" :options="productOptions" allow-clear show-search size="large" />
          <div class="field-hint">选择特定产品后，该SOP仅在此产品工单生产时显示；留空则所有产品通用</div>
        </a-form-item>

        <!-- 作业内容（文字描述） -->
        <a-form-item label="作业内容（文字描述）">
          <a-textarea v-model:value="formData.content" :rows="4" placeholder="操作步骤、工艺参数、注意事项等文字说明" />
        </a-form-item>

        <!-- 附件上传 -->
        <a-form-item label="作业指导书附件（PDF / Word / 图片）">
          <a-upload
            :file-list="fileList"
            :before-upload="beforeUpload"
            :on-remove="onFileRemove"
            :multiple="true"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          >
            <a-button><upload-outlined /> 选择文件</a-button>
            <template #tip>
              <div class="upload-tip">支持 PDF、Word(.doc/.docx)、图片，单个文件不超过 10MB，可多选</div>
            </template>
          </a-upload>
          <!-- 已上传文件列表 -->
          <div v-if="fileList.length > 0" class="file-list-preview">
            <div v-for="(file, idx) in fileList" :key="idx" class="file-item">
              <div class="file-icon">
                <file-pdf-outlined v-if="isPdf(file.name)" style="color:#ff4d4f;font-size:20px" />
                <file-word-outlined v-else-if="isWord(file.name)" style="color:#1890ff;font-size:20px" />
                <img v-else-if="isImage(file.name)" :src="file.url || file.thumbUrl" class="file-thumb" />
                <file-outlined v-else style="color:#999;font-size:20px" />
              </div>
              <div class="file-info">
                <div class="file-name">{{ file.name }}</div>
                <div class="file-size">{{ formatSize(file.size) }}</div>
              </div>
              <a-button type="link" danger size="small" @click="onFileRemove(file)">删除</a-button>
            </div>
          </div>
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 查看SOP详情弹窗 -->
    <a-modal v-model:open="viewVisible" :title="viewData.docNo + ' - ' + viewData.process" :footer="null" width="700" :body-style="{ maxHeight: '70vh', overflow: 'auto' }">
      <a-descriptions :column="2" bordered size="small" style="margin-bottom:16px">
        <a-descriptions-item label="工位">{{ viewData.workstation }}</a-descriptions-item>
        <a-descriptions-item label="适用产品">{{ viewData.productName || viewData.productNo || '通用（所有产品）' }}</a-descriptions-item>
        <a-descriptions-item label="版本">{{ viewData.version }}</a-descriptions-item>
        <a-descriptions-item label="状态"><a-tag :color="viewData.status === '启用' ? 'success' : 'default'">{{ viewData.status }}</a-tag></a-descriptions-item>
      </a-descriptions>

      <a-divider>作业内容</a-divider>
      <pre class="content-pre">{{ viewData.content || '（无文字描述）' }}</pre>

      <!-- 附件预览/下载 -->
      <template v-if="viewFiles.length > 0">
        <a-divider>附件文档</a-divider>
        <div class="view-files">
          <div v-for="(file, idx) in viewFiles" :key="idx" class="view-file-item">
            <div class="file-icon">
              <file-pdf-outlined v-if="isPdf(file.name)" style="color:#ff4d4f;font-size:28px" />
              <file-word-outlined v-else-if="isWord(file.name)" style="color:#1890ff;font-size:28px" />
              <img v-else-if="isImage(file.name)" :src="file.url" class="file-thumb-lg" />
              <file-outlined v-else style="color:#999;font-size:28px" />
            </div>
            <div class="file-detail">
              <div class="file-name">{{ file.name }}</div>
              <div class="file-size">{{ formatSize(file.size) }}</div>
            </div>
            <a-space>
              <a-button v-if="isImage(file.name)" type="link" size="small" @click="onPreviewFile(file)">预览</a-button>
              <a-button type="link" size="small" @click="onDownloadFile(file)">下载</a-button>
            </a-space>
          </div>
        </div>
      </template>
    </a-modal>

    <!-- 图片预览 -->
    <a-modal v-model:open="previewVisible" title="图片预览" :footer="null" width="800">
      <img :src="previewUrl" style="width:100%" />
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { message, Modal } from 'ant-design-vue'
import { OrderedListOutlined, UploadOutlined, FilePdfOutlined, FileWordOutlined, FileOutlined } from '@ant-design/icons-vue'
import SearchPanel from '@/components/SearchPanel.vue'
import AppTable from '@/components/AppTable.vue'
import { useTableData } from '@/composables/useTableData'
import { getEsopList, createEsop, updateEsop, deleteEsop } from '@/api/modules/basic-data'
import { getMaterialList } from '@/api/modules/basic-data'
import { getAssemblyWorkstationList, getAssemblyLineList } from '@/api/modules/production'
import { STATUS_OPTIONS } from '@/utils/constants'

const query = reactive({ docNo: '', process: '', productNo: '', line: '', status: '' })
const statusOptions = STATUS_OPTIONS
const productOptions = ref([])
const allProcessOptions = ref([])
const workstationData = ref([])
const lineOptions = ref([])

const { tableData, loading, pagination, onSearch, onRefresh, onPageChange } = useTableData(getEsopList)

/* ===== 文件上传 ===== */
const fileList = ref([])
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

function isPdf(name) { return /\.pdf$/i.test(name) }
function isWord(name) { return /\.(doc|docx)$/i.test(name) }
function isImage(name) { return /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(name) }

function formatSize(bytes) {
  if (!bytes) return ''
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1024 / 1024).toFixed(1) + ' MB'
}

function getAttachedFiles(record) {
  return (record.fileList || []).filter(f => f.name)
}

function beforeUpload(file) {
  if (file.size > MAX_FILE_SIZE) {
    message.error(`${file.name} 超过 10MB 限制`)
    return false
  }
  // 读取文件为 dataURL（模拟上传）
  const reader = new FileReader()
  reader.onload = (e) => {
    fileList.value.push({
      uid: file.uid || String(Date.now() + Math.random()),
      name: file.name,
      size: file.size,
      type: file.type,
      url: e.target.result,
      status: 'done',
    })
  }
  reader.readAsDataURL(file)
  return false // 阻止 a-upload 默认上传
}

function onFileRemove(file) {
  fileList.value = fileList.value.filter(f => f.uid !== file.uid)
}

/* ===== 弹窗 ===== */
const showModal = ref(false)
const submitting = ref(false)
const editId = ref(null)
const formData = reactive({ docNo: '', process: '', workstation: '', line: '', productNo: '', productName: '', version: 'V1.0', content: '', status: '启用', _line: '', fileList: [] })

/* ===== 引导式级联 ===== */
const lineProcessOptions = computed(() => {
  if (!formData._line) return []
  const processes = [...new Set(workstationData.value.filter(w => w.line === formData._line && w.process).map(w => w.process))]
  return processes.map(p => ({ label: p, value: p }))
})
const guideWorkstationOptions = computed(() => {
  if (!formData._line || !formData.process) return []
  return workstationData.value.filter(w => w.line === formData._line && w.process === formData.process).map(w => ({ label: `${w.name} (${w.process})`, value: w.name }))
})
function onLineChange() { formData.process = ''; formData.workstation = '' }
function onProcessChange() { formData.workstation = '' }

const columns = [
  { title: 'SOP编号', dataIndex: 'docNo', width: 100 },
  { title: '产线', dataIndex: 'line', width: 110 },
  { title: '工序', dataIndex: 'process', width: 100 },
  { title: '工位', dataIndex: 'workstation', width: 120 },
  { title: '适用产品', dataIndex: 'productNo', width: 180 },
  { title: '版本', dataIndex: 'version', width: 70 },
  { title: '作业内容', dataIndex: 'content', ellipsis: true },
  { title: '附件', dataIndex: 'fileCount', width: 70, align: 'center' },
  { title: '状态', dataIndex: 'status', width: 70 },
  { title: '操作', dataIndex: 'action', width: 150, fixed: 'right' },
]

/* ===== 查看详情 ===== */
const viewVisible = ref(false)
const viewData = reactive({})
const viewFiles = ref([])
const previewVisible = ref(false)
const previewUrl = ref('')

function onView(record) {
  Object.assign(viewData, record)
  viewFiles.value = getAttachedFiles(record)
  viewVisible.value = true
}

function onPreviewFile(file) {
  previewUrl.value = file.url
  previewVisible.value = true
}

function onDownloadFile(file) {
  const a = document.createElement('a')
  a.href = file.url
  a.download = file.name
  a.click()
}

/* ===== 新增/编辑 ===== */
function onAdd() {
  editId.value = null
  Object.assign(formData, { docNo: `SOP${String(Date.now()).slice(-6)}`, process: '', workstation: '', line: '', productNo: '', productName: '', version: 'V1.0', content: '', status: '启用', _line: '', fileList: [] })
  fileList.value = []
  showModal.value = true
}

function onEdit(record) {
  editId.value = record.id
  Object.assign(formData, { ...record, _line: record.line || '' })
  fileList.value = (record.fileList || []).map((f, i) => ({ ...f, uid: f.uid || String(i) }))
  showModal.value = true
}

async function onSubmit() {
  if (!formData.process || !formData.workstation) { message.warning('请完成产线→工序→工位的选择'); return }
  submitting.value = true
  try {
    const data = { ...formData, line: formData._line, fileList: fileList.value }
    if (editId.value) await updateEsop(editId.value, data)
    else await createEsop({ ...data, updateTime: new Date().toISOString().replace('T', ' ').substring(0, 19) })
    message.success(editId.value ? '更新成功' : '创建成功')
    showModal.value = false
    onRefresh()
  } catch {} finally { submitting.value = false }
}

async function onDelete(id) {
  Modal.confirm({ title: '确认删除', content: '确定要删除此SOP吗？', onOk: async () => { await deleteEsop(id); message.success('删除成功'); onRefresh() } })
}

onMounted(async () => {
  const [matRes, wsRes, lineRes, esopRes] = await Promise.all([
    getMaterialList({ page: 1, pageSize: 999 }),
    getAssemblyWorkstationList({ page: 1, pageSize: 999 }),
    getAssemblyLineList({ page: 1, pageSize: 999 }),
    getEsopList({ page: 1, pageSize: 999 }),
  ])
  productOptions.value = (matRes.records || []).map(r => ({ label: `${r.code} - ${r.name}`, value: r.code }))
  workstationData.value = (wsRes.records || []).map(r => ({ name: r.name, line: r.line, process: r.process || '' }))
  lineOptions.value = (lineRes.records || []).map(r => ({ label: r.name, value: r.name }))
  const processes = [...new Set((esopRes.records || []).map(r => r.process))].filter(Boolean)
  allProcessOptions.value = processes.map(p => ({ label: p, value: p }))
})

onRefresh()
</script>

<style scoped lang="less">
.guide-section {
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}
.guide-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}
.guide-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  padding: 10px 12px;
  border-radius: 6px;
  transition: all 0.3s;
  &.active { background: #e6f7ff; }
  &.done { background: #f6ffed; }
  &.disabled { opacity: 0.5; }
  &:last-child { margin-bottom: 0; }
}
.step-badge {
  width: 24px; height: 24px; border-radius: 50%; background: #1890ff; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600;
  flex-shrink: 0; margin-top: 2px;
}
.guide-step.done .step-badge { background: #52c41a; }
.step-body { flex: 1; }
.step-label { font-size: 13px; font-weight: 500; color: #333; margin-bottom: 6px; }
.step-hint { font-weight: 400; color: #999; font-size: 12px; }
.field-hint { font-size: 12px; color: #999; margin-top: 4px; }
.upload-tip { font-size: 12px; color: #999; margin-top: 4px; }
.content-pre { white-space: pre-wrap; font-size: 13px; line-height: 1.8; background: #fafafa; padding: 12px; border-radius: 6px; }
.file-list-preview { margin-top: 8px; }
.file-item {
  display: flex; align-items: center; gap: 10px; padding: 8px 12px;
  background: #fafafa; border-radius: 6px; margin-bottom: 6px; border: 1px solid #f0f0f0;
}
.file-icon { flex-shrink: 0; }
.file-thumb { width: 32px; height: 32px; object-fit: cover; border-radius: 4px; }
.file-thumb-lg { width: 100%; border-radius: 6px; }
.file-info { flex: 1; min-width: 0; }
.file-name { font-size: 13px; color: #333; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.file-size { font-size: 12px; color: #999; }
.view-files { display: flex; flex-direction: column; gap: 10px; }
.view-file-item {
  display: flex; align-items: center; gap: 14px; padding: 12px 16px;
  background: #fafafa; border-radius: 8px; border: 1px solid #f0f0f0;
}
.view-file-detail { flex: 1; }
</style>
