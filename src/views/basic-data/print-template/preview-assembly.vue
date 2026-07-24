<template>
  <div class="preview-page">
    <div class="toolbar">
      <span class="toolbar-title">总装成品标签 — 预览</span>
      <div style="flex:1"></div>
      <a-button type="primary" size="large" @click="onPrint" style="display:flex;align-items:center;gap:6px">
        <printer-outlined /> 打印
      </a-button>
      <a-input-number v-model:value="printQty" :min="1" :max="99" style="width:60px;margin-left:8px" />
      <span style="margin-left:4px;color:#999;font-size:13px">份</span>
    </div>

    <div ref="printArea" class="print-area">
      <div v-for="n in printQty" :key="n" class="label">
        <!-- 顶部装饰条 -->
        <div class="label-top-bar"></div>

        <!-- 公司信息 -->
        <div class="label-header">
          <div class="company-name">XX智能制造有限公司</div>
          <div class="label-type">成品标签</div>
        </div>

        <!-- SN + 条形码 -->
        <div class="barcode-section">
          <svg class="barcode" viewBox="0 0 280 60" width="240" height="52">
            <!-- 模拟真实条形码 -->
            <rect x="0" y="0" width="2" height="50" fill="#000"/>
            <rect x="4" y="0" width="1" height="50" fill="#000"/>
            <rect x="7" y="0" width="3" height="50" fill="#000"/>
            <rect x="12" y="0" width="1" height="50" fill="#000"/>
            <rect x="15" y="0" width="2" height="50" fill="#000"/>
            <rect x="19" y="0" width="1" height="50" fill="#000"/>
            <rect x="22" y="0" width="3" height="50" fill="#000"/>
            <rect x="27" y="0" width="2" height="50" fill="#000"/>
            <rect x="31" y="0" width="1" height="50" fill="#000"/>
            <rect x="34" y="0" width="2" height="50" fill="#000"/>
            <rect x="38" y="0" width="3" height="50" fill="#000"/>
            <rect x="43" y="0" width="1" height="50" fill="#000"/>
            <rect x="46" y="0" width="2" height="50" fill="#000"/>
            <rect x="50" y="0" width="1" height="50" fill="#000"/>
            <rect x="53" y="0" width="3" height="50" fill="#000"/>
            <rect x="58" y="0" width="2" height="50" fill="#000"/>
            <rect x="62" y="0" width="1" height="50" fill="#000"/>
            <rect x="65" y="0" width="2" height="50" fill="#000"/>
            <rect x="69" y="0" width="3" height="50" fill="#000"/>
            <rect x="74" y="0" width="1" height="50" fill="#000"/>
            <rect x="77" y="0" width="2" height="50" fill="#000"/>
            <rect x="81" y="0" width="1" height="50" fill="#000"/>
            <rect x="84" y="0" width="3" height="50" fill="#000"/>
            <rect x="89" y="0" width="2" height="50" fill="#000"/>
            <rect x="93" y="0" width="1" height="50" fill="#000"/>
            <rect x="96" y="0" width="2" height="50" fill="#000"/>
            <rect x="100" y="0" width="3" height="50" fill="#000"/>
            <rect x="105" y="0" width="1" height="50" fill="#000"/>
            <rect x="108" y="0" width="2" height="50" fill="#000"/>
            <rect x="112" y="0" width="1" height="50" fill="#000"/>
            <rect x="115" y="0" width="3" height="50" fill="#000"/>
            <rect x="120" y="0" width="2" height="50" fill="#000"/>
            <rect x="124" y="0" width="1" height="50" fill="#000"/>
            <rect x="127" y="0" width="2" height="50" fill="#000"/>
            <rect x="131" y="0" width="3" height="50" fill="#000"/>
            <rect x="136" y="0" width="1" height="50" fill="#000"/>
            <rect x="139" y="0" width="2" height="50" fill="#000"/>
            <rect x="143" y="0" width="1" height="50" fill="#000"/>
            <rect x="146" y="0" width="3" height="50" fill="#000"/>
            <rect x="151" y="0" width="2" height="50" fill="#000"/>
            <rect x="155" y="0" width="1" height="50" fill="#000"/>
            <rect x="158" y="0" width="2" height="50" fill="#000"/>
            <rect x="162" y="0" width="3" height="50" fill="#000"/>
            <rect x="167" y="0" width="1" height="50" fill="#000"/>
            <rect x="170" y="0" width="2" height="50" fill="#000"/>
            <rect x="174" y="0" width="1" height="50" fill="#000"/>
            <rect x="177" y="0" width="3" height="50" fill="#000"/>
            <rect x="182" y="0" width="2" height="50" fill="#000"/>
            <rect x="186" y="0" width="1" height="50" fill="#000"/>
            <rect x="189" y="0" width="2" height="50" fill="#000"/>
            <rect x="193" y="0" width="3" height="50" fill="#000"/>
            <rect x="198" y="0" width="1" height="50" fill="#000"/>
            <rect x="201" y="0" width="2" height="50" fill="#000"/>
            <rect x="205" y="0" width="1" height="50" fill="#000"/>
            <rect x="208" y="0" width="3" height="50" fill="#000"/>
            <rect x="213" y="0" width="2" height="50" fill="#000"/>
            <rect x="217" y="0" width="1" height="50" fill="#000"/>
            <rect x="220" y="0" width="2" height="50" fill="#000"/>
            <rect x="224" y="0" width="3" height="50" fill="#000"/>
            <rect x="229" y="0" width="1" height="50" fill="#000"/>
            <rect x="232" y="0" width="2" height="50" fill="#000"/>
            <rect x="236" y="0" width="1" height="50" fill="#000"/>
            <rect x="239" y="0" width="3" height="50" fill="#000"/>
            <rect x="244" y="0" width="2" height="50" fill="#000"/>
            <rect x="248" y="0" width="1" height="50" fill="#000"/>
            <rect x="251" y="0" width="2" height="50" fill="#000"/>
            <rect x="255" y="0" width="3" height="50" fill="#000"/>
            <rect x="260" y="0" width="1" height="50" fill="#000"/>
            <rect x="263" y="0" width="2" height="50" fill="#000"/>
            <rect x="267" y="0" width="1" height="50" fill="#000"/>
            <rect x="270" y="0" width="3" height="50" fill="#000"/>
            <rect x="275" y="0" width="2" height="50" fill="#000"/>
          </svg>
          <div class="sn-text">SN: KR2026072400001</div>
        </div>

        <!-- 信息区 -->
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">产品型号</span>
            <span class="info-value">KR16/250DN5W-D8</span>
          </div>
          <div class="info-item">
            <span class="info-label">生产日期</span>
            <span class="info-value">2026-07-24</span>
          </div>
        </div>

        <!-- 底部装饰 -->
        <div class="label-footer">
          <span class="footer-text">检验合格</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PrinterOutlined } from '@ant-design/icons-vue'

const printArea = ref(null)
const printQty = ref(1)

function onPrint() {
  document.title = '总装成品标签'
  setTimeout(() => window.print(), 100)
}
</script>

<style scoped>
.preview-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.toolbar {
  background: #fff;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.toolbar-title { font-size: 16px; font-weight: 600; color: #333; }

.print-area {
  padding: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
}

.label {
  width: 300px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.label-top-bar {
  height: 6px;
  background: linear-gradient(90deg, #1890ff, #36cfc9);
}

.label-header {
  text-align: center;
  padding: 16px 16px 12px;
  border-bottom: 1px dashed #e8e8e8;
}
.company-name {
  font-size: 11px;
  color: #999;
  letter-spacing: 1px;
}
.label-type {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin-top: 4px;
}

.barcode-section {
  padding: 16px;
  text-align: center;
  background: #fafafa;
}
.barcode { display: block; margin: 0 auto; }
.sn-text {
  font-family: 'Courier New', monospace;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-top: 8px;
  letter-spacing: 1.5px;
}

.info-grid {
  padding: 16px;
}
.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
.info-item:last-child { border-bottom: none; }
.info-label {
  font-size: 13px;
  color: #999;
}
.info-value {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.label-footer {
  padding: 10px 16px;
  background: linear-gradient(90deg, #f6ffed, #e6fffb);
  text-align: center;
  border-top: 1px dashed #b7eb8f;
}
.footer-text {
  font-size: 12px;
  font-weight: 600;
  color: #52c41a;
  letter-spacing: 4px;
}

@media print {
  .toolbar { display: none !important; }
  .preview-page { background: #fff; }
  .print-area { padding: 12px; gap: 12px; }
  .label { box-shadow: none; border: 1px solid #ccc; page-break-inside: avoid; }
}
</style>
