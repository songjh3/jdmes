<template>
  <div class="preview-page">
    <!-- 顶部操作栏 -->
    <div class="toolbar">
      <a-button @click="$router.back()" style="margin-right:12px"><left-outlined /> 返回</a-button>
      <span class="toolbar-title">总装成品模板 — 预览</span>
      <div style="flex:1"></div>
      <a-button type="primary" size="large" @click="onPrint" style="display:flex;align-items:center;gap:6px">
        <printer-outlined /> 打印
      </a-button>
      <a-input-number v-model:value="printQty" :min="1" :max="99" style="width:60px;margin-left:8px" />
      <span style="margin-left:4px;color:#999;font-size:13px">份</span>
    </div>

    <!-- 打印区域 -->
    <div ref="printArea" class="print-area">
      <!-- 单个标签（模拟60×40不干胶, 横排2列） -->
      <div v-for="n in (showAll ? printQty : 1)" :key="n" class="label-tag">
        <div class="label-header">
          <div class="label-company">XX智能制造有限公司</div>
          <div class="label-title">总装成品标签</div>
        </div>
        <div class="label-barcode">
          <svg viewBox="0 0 300 50" width="100%" height="40">
            <rect x="0" y="0" width="3" height="40" fill="#000"/><rect x="5" y="0" width="1" height="40" fill="#000"/>
            <rect x="8" y="0" width="4" height="40" fill="#000"/><rect x="14" y="0" width="1" height="40" fill="#000"/>
            <rect x="17" y="0" width="2" height="40" fill="#000"/><rect x="21" y="0" width="3" height="40" fill="#000"/>
            <rect x="26" y="0" width="1" height="40" fill="#000"/><rect x="29" y="0" width="4" height="40" fill="#000"/>
            <rect x="35" y="0" width="1" height="40" fill="#000"/><rect x="38" y="0" width="2" height="40" fill="#000"/>
            <rect x="42" y="0" width="3" height="40" fill="#000"/><rect x="47" y="0" width="1" height="40" fill="#000"/>
            <rect x="50" y="0" width="4" height="40" fill="#000"/><rect x="56" y="0" width="1" height="40" fill="#000"/>
            <rect x="59" y="0" width="2" height="40" fill="#000"/><rect x="63" y="0" width="3" height="40" fill="#000"/>
            <rect x="68" y="0" width="1" height="40" fill="#000"/><rect x="71" y="0" width="4" height="40" fill="#000"/>
            <rect x="77" y="0" width="2" height="40" fill="#000"/><rect x="81" y="0" width="3" height="40" fill="#000"/>
            <rect x="86" y="0" width="1" height="40" fill="#000"/><rect x="89" y="0" width="2" height="40" fill="#000"/>
            <rect x="93" y="0" width="4" height="40" fill="#000"/><rect x="99" y="0" width="1" height="40" fill="#000"/>
            <rect x="102" y="0" width="3" height="40" fill="#000"/><rect x="107" y="0" width="2" height="40" fill="#000"/>
            <rect x="111" y="0" width="1" height="40" fill="#000"/><rect x="114" y="0" width="4" height="40" fill="#000"/>
            <rect x="120" y="0" width="1" height="40" fill="#000"/><rect x="123" y="0" width="3" height="40" fill="#000"/>
            <rect x="128" y="0" width="2" height="40" fill="#000"/><rect x="132" y="0" width="1" height="40" fill="#000"/>
            <rect x="135" y="0" width="4" height="40" fill="#000"/><rect x="141" y="0" width="2" height="40" fill="#000"/>
            <rect x="145" y="0" width="3" height="40" fill="#000"/><rect x="150" y="0" width="1" height="40" fill="#000"/>
            <rect x="153" y="0" width="2" height="40" fill="#000"/><rect x="157" y="0" width="4" height="40" fill="#000"/>
            <rect x="163" y="0" width="1" height="40" fill="#000"/><rect x="166" y="0" width="3" height="40" fill="#000"/>
            <rect x="171" y="0" width="2" height="40" fill="#000"/><rect x="175" y="0" width="1" height="40" fill="#000"/>
            <rect x="178" y="0" width="4" height="40" fill="#000"/><rect x="184" y="0" width="1" height="40" fill="#000"/>
            <rect x="187" y="0" width="3" height="40" fill="#000"/><rect x="192" y="0" width="2" height="40" fill="#000"/>
            <rect x="196" y="0" width="1" height="40" fill="#000"/><rect x="199" y="0" width="4" height="40" fill="#000"/>
            <rect x="205" y="0" width="2" height="40" fill="#000"/><rect x="209" y="0" width="3" height="40" fill="#000"/>
            <rect x="214" y="0" width="1" height="40" fill="#000"/><rect x="217" y="0" width="2" height="40" fill="#000"/>
            <rect x="221" y="0" width="4" height="40" fill="#000"/><rect x="227" y="0" width="1" height="40" fill="#000"/>
            <rect x="230" y="0" width="3" height="40" fill="#000"/><rect x="235" y="0" width="2" height="40" fill="#000"/>
            <rect x="239" y="0" width="1" height="40" fill="#000"/><rect x="242" y="0" width="4" height="40" fill="#000"/>
            <rect x="248" y="0" width="1" height="40" fill="#000"/><rect x="251" y="0" width="3" height="40" fill="#000"/>
            <rect x="256" y="0" width="2" height="40" fill="#000"/><rect x="260" y="0" width="1" height="40" fill="#000"/>
            <rect x="263" y="0" width="4" height="40" fill="#000"/><rect x="269" y="0" width="2" height="40" fill="#000"/>
            <rect x="273" y="0" width="3" height="40" fill="#000"/><rect x="278" y="0" width="1" height="40" fill="#000"/>
            <rect x="281" y="0" width="2" height="40" fill="#000"/><rect x="285" y="0" width="4" height="40" fill="#000"/>
            <rect x="291" y="0" width="2" height="40" fill="#000"/><rect x="295" y="0" width="3" height="40" fill="#000"/>
          </svg>
          <div class="barcode-text">0032001005000005</div>
        </div>
        <div class="label-body">
          <div class="label-row"><span class="label-key">成品名称</span><span class="label-val">热泵热水机(KR16/250DN5W-D8)</span></div>
          <div class="label-row"><span class="label-key">物料编码</span><span class="label-val">0032001005000005</span></div>
          <div class="label-row"><span class="label-key">工单号</span><span class="label-val">WO20260724001</span></div>
          <div class="label-row"><span class="label-key">生产日期</span><span class="label-val">2026-07-24</span></div>
          <div class="label-row"><span class="label-key">数量</span><span class="label-val">50</span><span style="color:#999;font-size:10px;margin-left:4px">台</span></div>
          <div class="label-row"><span class="label-key">检验状态</span><span class="label-val" style="color:#52c41a">合格 ✔</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { LeftOutlined, PrinterOutlined } from '@ant-design/icons-vue'

const printArea = ref(null)
const printQty = ref(1)
const showAll = ref(false)

function onPrint() {
  showAll.value = true
  // 打印份数用 CSS 重复
  document.title = '总装成品标签'
  setTimeout(() => {
    window.print()
    showAll.value = false
  }, 100)
}
</script>

<style scoped>
.preview-page { background: #f0f2f5; min-height: 100vh; padding-bottom: 40px; }
.toolbar {
  background: #fff; padding: 12px 24px; display: flex; align-items: center;
  position: sticky; top: 0; z-index: 100; box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.toolbar-title { font-size: 16px; font-weight: 600; color: #333; }

.print-area {
  padding: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}
.label-tag {
  width: 280px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 12px;
  font-size: 11px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  page-break-inside: avoid;
  break-inside: avoid;
}
.label-header {
  text-align: center;
  border-bottom: 1px dashed #ddd;
  padding-bottom: 6px;
  margin-bottom: 8px;
}
.label-company { font-size: 10px; color: #999; }
.label-title { font-size: 13px; font-weight: 700; color: #1a1a1a; margin-top: 2px; }
.label-barcode { text-align: center; margin-bottom: 8px; }
.barcode-text { font-family: 'Courier New', monospace; font-size: 11px; color: #333; letter-spacing: 2px; }
.label-body { }
.label-row { display: flex; justify-content: space-between; line-height: 20px; }
.label-key { color: #999; }
.label-val { color: #333; font-weight: 500; text-align: right; }

/* 打印样式 */
@media print {
  .toolbar { display: none !important; }
  .preview-page { background: #fff; padding: 0; }
  .print-area { padding: 8px; gap: 6px; }
  .label-tag { border: 1px solid #ccc; box-shadow: none; page-break-inside: avoid; }
}
</style>
