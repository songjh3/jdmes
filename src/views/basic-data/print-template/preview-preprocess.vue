<template>
  <div class="preview-page">
    <div class="toolbar">
      <span class="toolbar-title">前工序完工流转卡 — 预览</span>
      <div style="flex:1"></div>
      <a-button type="primary" size="large" @click="onPrint" style="display:flex;align-items:center;gap:6px">
        <printer-outlined /> 打印
      </a-button>
      <a-input-number v-model:value="printQty" :min="1" :max="99" style="width:60px;margin-left:8px" />
      <span style="margin-left:4px;color:#999;font-size:13px">份</span>
    </div>

    <div ref="printArea" class="print-area">
      <div v-for="n in printQty" :key="n" class="card">
        <!-- 顶部装饰 -->
        <div class="card-top-bar"></div>

        <!-- 卡头 -->
        <div class="card-header">
          <div class="company-name">XX智能制造有限公司</div>
          <div class="card-title">前工序完工流转卡</div>
          <div class="card-no">卡号: FL20260724-001</div>
        </div>

        <!-- 主体信息 -->
        <div class="card-body">
          <table class="info-table">
            <tr>
              <td class="td-label">工单号</td>
              <td class="td-value highlight">PPWO20260724001</td>
              <td class="td-label">料号</td>
              <td class="td-value">330000025</td>
            </tr>
            <tr>
              <td class="td-label">物料名称</td>
              <td class="td-value" colspan="3">钣金箱体(左面板)</td>
            </tr>
            <tr>
              <td class="td-label">需求数量</td>
              <td class="td-value highlight">200 件</td>
              <td class="td-label">完工数量</td>
              <td class="td-value">200 件</td>
            </tr>
            <tr>
              <td class="td-label">计划开始</td>
              <td class="td-value">2026-07-24 08:00</td>
              <td class="td-label">计划结束</td>
              <td class="td-value">2026-07-24 17:00</td>
            </tr>
            <tr>
              <td class="td-label">工序</td>
              <td class="td-value">冲压成型</td>
              <td class="td-label">车间/工段</td>
              <td class="td-value">钣金车间 / 冲压工段</td>
            </tr>
          </table>
        </div>

        <!-- 二维码区域 -->
        <div class="qr-section">
          <div class="qr-box">
            <!-- 模拟二维码图案 -->
            <svg class="qr-code" viewBox="0 0 100 100" width="80" height="80">
              <!-- 定位图案 - 左上 -->
              <rect x="0" y="0" width="21" height="21" fill="#000"/>
              <rect x="3" y="3" width="15" height="15" fill="#fff"/>
              <rect x="6" y="6" width="9" height="9" fill="#000"/>
              <!-- 定位图案 - 右上 -->
              <rect x="79" y="0" width="21" height="21" fill="#000"/>
              <rect x="82" y="3" width="15" height="15" fill="#fff"/>
              <rect x="85" y="6" width="9" height="9" fill="#000"/>
              <!-- 定位图案 - 左下 -->
              <rect x="0" y="79" width="21" height="21" fill="#000"/>
              <rect x="3" y="82" width="15" height="15" fill="#fff"/>
              <rect x="6" y="85" width="9" height="9" fill="#000"/>
              <!-- 数据区域模拟 -->
              <rect x="24" y="0" width="3" height="3" fill="#000"/>
              <rect x="30" y="0" width="3" height="3" fill="#000"/>
              <rect x="36" y="0" width="3" height="3" fill="#000"/>
              <rect x="24" y="6" width="3" height="3" fill="#000"/>
              <rect x="33" y="6" width="3" height="3" fill="#000"/>
              <rect x="42" y="6" width="3" height="3" fill="#000"/>
              <rect x="27" y="12" width="3" height="3" fill="#000"/>
              <rect x="36" y="12" width="3" height="3" fill="#000"/>
              <rect x="0" y="24" width="3" height="3" fill="#000"/>
              <rect x="6" y="24" width="3" height="3" fill="#000"/>
              <rect x="15" y="24" width="3" height="3" fill="#000"/>
              <rect x="24" y="24" width="3" height="3" fill="#000"/>
              <rect x="30" y="24" width="3" height="3" fill="#000"/>
              <rect x="39" y="24" width="3" height="3" fill="#000"/>
              <rect x="48" y="24" width="3" height="3" fill="#000"/>
              <rect x="57" y="24" width="3" height="3" fill="#000"/>
              <rect x="66" y="24" width="3" height="3" fill="#000"/>
              <rect x="75" y="24" width="3" height="3" fill="#000"/>
              <rect x="84" y="24" width="3" height="3" fill="#000"/>
              <rect x="93" y="24" width="3" height="3" fill="#000"/>
              <rect x="3" y="30" width="3" height="3" fill="#000"/>
              <rect x="12" y="30" width="3" height="3" fill="#000"/>
              <rect x="21" y="30" width="3" height="3" fill="#000"/>
              <rect x="33" y="30" width="3" height="3" fill="#000"/>
              <rect x="42" y="30" width="3" height="3" fill="#000"/>
              <rect x="51" y="30" width="3" height="3" fill="#000"/>
              <rect x="60" y="30" width="3" height="3" fill="#000"/>
              <rect x="69" y="30" width="3" height="3" fill="#000"/>
              <rect x="78" y="30" width="3" height="3" fill="#000"/>
              <rect x="87" y="30" width="3" height="3" fill="#000"/>
              <rect x="0" y="36" width="3" height="3" fill="#000"/>
              <rect x="9" y="36" width="3" height="3" fill="#000"/>
              <rect x="18" y="36" width="3" height="3" fill="#000"/>
              <rect x="27" y="36" width="3" height="3" fill="#000"/>
              <rect x="36" y="36" width="3" height="3" fill="#000"/>
              <rect x="45" y="36" width="3" height="3" fill="#000"/>
              <rect x="54" y="36" width="3" height="3" fill="#000"/>
              <rect x="63" y="36" width="3" height="3" fill="#000"/>
              <rect x="72" y="36" width="3" height="3" fill="#000"/>
              <rect x="81" y="36" width="3" height="3" fill="#000"/>
              <rect x="90" y="36" width="3" height="3" fill="#000"/>
              <!-- 中间区域 -->
              <rect x="42" y="42" width="15" height="15" fill="#000"/>
              <rect x="45" y="45" width="9" height="9" fill="#fff"/>
              <rect x="48" y="48" width="3" height="3" fill="#000"/>
              <!-- 更多数据点 -->
              <rect x="60" y="42" width="3" height="3" fill="#000"/>
              <rect x="69" y="42" width="3" height="3" fill="#000"/>
              <rect x="78" y="42" width="3" height="3" fill="#000"/>
              <rect x="87" y="42" width="3" height="3" fill="#000"/>
              <rect x="96" y="42" width="3" height="3" fill="#000"/>
              <rect x="60" y="51" width="3" height="3" fill="#000"/>
              <rect x="69" y="51" width="3" height="3" fill="#000"/>
              <rect x="78" y="51" width="3" height="3" fill="#000"/>
              <rect x="87" y="51" width="3" height="3" fill="#000"/>
              <rect x="96" y="51" width="3" height="3" fill="#000"/>
              <rect x="60" y="60" width="3" height="3" fill="#000"/>
              <rect x="69" y="60" width="3" height="3" fill="#000"/>
              <rect x="78" y="60" width="3" height="3" fill="#000"/>
              <rect x="87" y="60" width="3" height="3" fill="#000"/>
              <rect x="96" y="60" width="3" height="3" fill="#000"/>
              <!-- 底部数据 -->
              <rect x="0" y="66" width="3" height="3" fill="#000"/>
              <rect x="9" y="66" width="3" height="3" fill="#000"/>
              <rect x="18" y="66" width="3" height="3" fill="#000"/>
              <rect x="27" y="66" width="3" height="3" fill="#000"/>
              <rect x="36" y="66" width="3" height="3" fill="#000"/>
              <rect x="45" y="66" width="3" height="3" fill="#000"/>
              <rect x="54" y="66" width="3" height="3" fill="#000"/>
              <rect x="63" y="66" width="3" height="3" fill="#000"/>
              <rect x="72" y="66" width="3" height="3" fill="#000"/>
              <rect x="81" y="66" width="3" height="3" fill="#000"/>
              <rect x="90" y="66" width="3" height="3" fill="#000"/>
              <rect x="3" y="72" width="3" height="3" fill="#000"/>
              <rect x="12" y="72" width="3" height="3" fill="#000"/>
              <rect x="21" y="72" width="3" height="3" fill="#000"/>
              <rect x="30" y="72" width="3" height="3" fill="#000"/>
              <rect x="39" y="72" width="3" height="3" fill="#000"/>
              <rect x="48" y="72" width="3" height="3" fill="#000"/>
              <rect x="57" y="72" width="3" height="3" fill="#000"/>
              <rect x="66" y="72" width="3" height="3" fill="#000"/>
              <rect x="75" y="72" width="3" height="3" fill="#000"/>
              <rect x="84" y="72" width="3" height="3" fill="#000"/>
              <rect x="93" y="72" width="3" height="3" fill="#000"/>
              <rect x="24" y="78" width="3" height="3" fill="#000"/>
              <rect x="33" y="78" width="3" height="3" fill="#000"/>
              <rect x="42" y="78" width="3" height="3" fill="#000"/>
              <rect x="51" y="78" width="3" height="3" fill="#000"/>
              <rect x="60" y="78" width="3" height="3" fill="#000"/>
              <rect x="69" y="78" width="3" height="3" fill="#000"/>
              <rect x="78" y="78" width="3" height="3" fill="#000"/>
              <rect x="87" y="78" width="3" height="3" fill="#000"/>
              <rect x="96" y="78" width="3" height="3" fill="#000"/>
              <rect x="24" y="84" width="3" height="3" fill="#000"/>
              <rect x="33" y="84" width="3" height="3" fill="#000"/>
              <rect x="42" y="84" width="3" height="3" fill="#000"/>
              <rect x="51" y="84" width="3" height="3" fill="#000"/>
              <rect x="60" y="84" width="3" height="3" fill="#000"/>
              <rect x="69" y="84" width="3" height="3" fill="#000"/>
              <rect x="78" y="84" width="3" height="3" fill="#000"/>
              <rect x="87" y="84" width="3" height="3" fill="#000"/>
              <rect x="96" y="84" width="3" height="3" fill="#000"/>
              <rect x="24" y="90" width="3" height="3" fill="#000"/>
              <rect x="33" y="90" width="3" height="3" fill="#000"/>
              <rect x="42" y="90" width="3" height="3" fill="#000"/>
              <rect x="51" y="90" width="3" height="3" fill="#000"/>
              <rect x="60" y="90" width="3" height="3" fill="#000"/>
              <rect x="69" y="90" width="3" height="3" fill="#000"/>
              <rect x="78" y="90" width="3" height="3" fill="#000"/>
              <rect x="87" y="90" width="3" height="3" fill="#000"/>
              <rect x="96" y="90" width="3" height="3" fill="#000"/>
              <rect x="24" y="96" width="3" height="3" fill="#000"/>
              <rect x="33" y="96" width="3" height="3" fill="#000"/>
              <rect x="42" y="96" width="3" height="3" fill="#000"/>
              <rect x="51" y="96" width="3" height="3" fill="#000"/>
              <rect x="60" y="96" width="3" height="3" fill="#000"/>
              <rect x="69" y="96" width="3" height="3" fill="#000"/>
              <rect x="78" y="96" width="3" height="3" fill="#000"/>
              <rect x="87" y="96" width="3" height="3" fill="#000"/>
              <rect x="96" y="96" width="3" height="3" fill="#000"/>
            </svg>
          </div>
          <div class="qr-label">扫描二维码查看工单详情</div>
        </div>

        <!-- 签章区 -->
        <div class="card-footer">
          <div class="sign-item">
            <div class="sign-label">操作人</div>
            <div class="sign-line"></div>
          </div>
          <div class="sign-item">
            <div class="sign-label">检验员</div>
            <div class="sign-line"></div>
          </div>
          <div class="sign-item">
            <div class="sign-label">日期</div>
            <div class="sign-line"></div>
          </div>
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
  document.title = '前工序完工流转卡'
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

.card {
  width: 480px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.card-top-bar {
  height: 6px;
  background: linear-gradient(90deg, #fa8c16, #faad14);
}

.card-header {
  text-align: center;
  padding: 20px 16px 16px;
  border-bottom: 2px solid #333;
  margin: 0 16px;
}
.company-name {
  font-size: 11px;
  color: #999;
  letter-spacing: 1px;
}
.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: 6px;
  margin: 6px 0;
}
.card-no {
  font-size: 12px;
  color: #666;
  font-family: 'Courier New', monospace;
}

.card-body {
  padding: 16px;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
}
.info-table td {
  border: 1px solid #e8e8e8;
  padding: 10px 12px;
  font-size: 13px;
}
.td-label {
  background: #fafafa;
  color: #666;
  font-weight: 500;
  width: 80px;
  text-align: center;
}
.td-value {
  color: #333;
  font-weight: 500;
}
.td-value.highlight {
  color: #1890ff;
  font-weight: 700;
  font-size: 14px;
}

.qr-section {
  padding: 16px;
  text-align: center;
  background: #fafafa;
  margin: 0 16px;
  border-radius: 4px;
}
.qr-box {
  display: inline-block;
  padding: 8px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
}
.qr-label {
  font-size: 11px;
  color: #999;
  margin-top: 8px;
}

.card-footer {
  display: flex;
  padding: 16px;
  gap: 24px;
}
.sign-item {
  flex: 1;
  text-align: center;
}
.sign-label {
  font-size: 11px;
  color: #999;
  margin-bottom: 8px;
}
.sign-line {
  height: 1px;
  background: #333;
  margin: 0 8px;
}

@media print {
  .toolbar { display: none !important; }
  .preview-page { background: #fff; }
  .print-area { padding: 16px; gap: 16px; }
  .card { box-shadow: none; border: 1px solid #ccc; page-break-inside: avoid; }
}
</style>
