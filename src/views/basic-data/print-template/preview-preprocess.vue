<template>
  <div class="preview-page">
    <!-- 顶部操作栏 -->
    <div class="toolbar">
      <a-button @click="$router.back()" style="margin-right:12px"><left-outlined /> 返回</a-button>
      <span class="toolbar-title">前工序完工流转卡 — 预览</span>
      <div style="flex:1"></div>
      <a-button type="primary" size="large" @click="onPrint" style="display:flex;align-items:center;gap:6px">
        <printer-outlined /> 打印
      </a-button>
      <a-input-number v-model:value="printQty" :min="1" :max="99" style="width:60px;margin-left:8px" />
      <span style="margin-left:4px;color:#999;font-size:13px">份</span>
    </div>

    <!-- 打印区域 -->
    <div ref="printArea" class="print-area">
      <div v-for="n in (showAll ? printQty : 1)" :key="n" class="card-sheet">
        <!-- 标题区 -->
        <div class="card-header">
          <div class="card-company">XX智能制造有限公司</div>
          <div class="card-title">前工序完工流转卡</div>
          <div class="card-no">卡号: FL20260724-001</div>
        </div>

        <!-- 主体信息 -->
        <table class="card-table">
          <tr>
            <td class="td-label">工件名称</td>
            <td class="td-value">钣金箱体(左面板)</td>
            <td class="td-label">工件编号</td>
            <td class="td-value">BJ-BX-001</td>
          </tr>
          <tr>
            <td class="td-label">物料编码</td>
            <td class="td-value">330000025</td>
            <td class="td-label">物料名称</td>
            <td class="td-value">外壳筒身</td>
          </tr>
          <tr>
            <td class="td-label">工序名称</td>
            <td class="td-value">冲压成型</td>
            <td class="td-label">工序编号</td>
            <td class="td-value">OP-030</td>
          </tr>
          <tr>
            <td class="td-label">车间</td>
            <td class="td-value">钣金车间</td>
            <td class="td-label">工段</td>
            <td class="td-value">冲压工段</td>
          </tr>
          <tr>
            <td class="td-label">计划数量</td>
            <td class="td-value">200 件</td>
            <td class="td-label">完工数量</td>
            <td class="td-value">200 件</td>
          </tr>
          <tr>
            <td class="td-label">生产工单</td>
            <td class="td-value" colspan="3">PPWO20260724001</td>
          </tr>
        </table>

        <!-- 条码区 -->
        <div class="card-barcode">
          <svg viewBox="0 0 300 36" width="260" height="30">
            <rect x="0" y="0" width="3" height="30" fill="#000"/><rect x="5" y="0" width="1" height="30" fill="#000"/>
            <rect x="8" y="0" width="4" height="30" fill="#000"/><rect x="14" y="0" width="1" height="30" fill="#000"/>
            <rect x="17" y="0" width="2" height="30" fill="#000"/><rect x="21" y="0" width="3" height="30" fill="#000"/>
            <rect x="26" y="0" width="1" height="30" fill="#000"/><rect x="29" y="0" width="4" height="30" fill="#000"/>
            <rect x="35" y="0" width="1" height="30" fill="#000"/><rect x="38" y="0" width="2" height="30" fill="#000"/>
            <rect x="42" y="0" width="3" height="30" fill="#000"/><rect x="47" y="0" width="1" height="30" fill="#000"/>
            <rect x="50" y="0" width="4" height="30" fill="#000"/><rect x="56" y="0" width="1" height="30" fill="#000"/>
            <rect x="59" y="0" width="2" height="30" fill="#000"/><rect x="63" y="0" width="3" height="30" fill="#000"/>
            <rect x="68" y="0" width="1" height="30" fill="#000"/><rect x="71" y="0" width="4" height="30" fill="#000"/>
            <rect x="77" y="0" width="2" height="30" fill="#000"/><rect x="81" y="0" width="3" height="30" fill="#000"/>
            <rect x="86" y="0" width="1" height="30" fill="#000"/><rect x="89" y="0" width="2" height="30" fill="#000"/>
            <rect x="93" y="0" width="4" height="30" fill="#000"/><rect x="99" y="0" width="1" height="30" fill="#000"/>
            <rect x="102" y="0" width="3" height="30" fill="#000"/><rect x="107" y="0" width="2" height="30" fill="#000"/>
            <rect x="111" y="0" width="1" height="30" fill="#000"/><rect x="114" y="0" width="4" height="30" fill="#000"/>
            <rect x="120" y="0" width="1" height="30" fill="#000"/><rect x="123" y="0" width="3" height="30" fill="#000"/>
            <rect x="128" y="0" width="2" height="30" fill="#000"/><rect x="132" y="0" width="1" height="30" fill="#000"/>
            <rect x="135" y="0" width="4" height="30" fill="#000"/><rect x="141" y="0" width="2" height="30" fill="#000"/>
            <rect x="145" y="0" width="3" height="30" fill="#000"/><rect x="150" y="0" width="1" height="30" fill="#000"/>
            <rect x="153" y="0" width="2" height="30" fill="#000"/><rect x="157" y="0" width="4" height="30" fill="#000"/>
            <rect x="163" y="0" width="1" height="30" fill="#000"/><rect x="166" y="0" width="3" height="30" fill="#000"/>
            <rect x="171" y="0" width="2" height="30" fill="#000"/><rect x="175" y="0" width="1" height="30" fill="#000"/>
            <rect x="178" y="0" width="4" height="30" fill="#000"/><rect x="184" y="0" width="1" height="30" fill="#000"/>
            <rect x="187" y="0" width="3" height="30" fill="#000"/><rect x="192" y="0" width="2" height="30" fill="#000"/>
            <rect x="196" y="0" width="1" height="30" fill="#000"/><rect x="199" y="0" width="4" height="30" fill="#000"/>
            <rect x="205" y="0" width="2" height="30" fill="#000"/><rect x="209" y="0" width="3" height="30" fill="#000"/>
            <rect x="214" y="0" width="1" height="30" fill="#000"/><rect x="217" y="0" width="2" height="30" fill="#000"/>
            <rect x="221" y="0" width="4" height="30" fill="#000"/><rect x="227" y="0" width="1" height="30" fill="#000"/>
            <rect x="230" y="0" width="3" height="30" fill="#000"/><rect x="235" y="0" width="2" height="30" fill="#000"/>
            <rect x="239" y="0" width="1" height="30" fill="#000"/><rect x="242" y="0" width="4" height="30" fill="#000"/>
            <rect x="248" y="0" width="1" height="30" fill="#000"/><rect x="251" y="0" width="3" height="30" fill="#000"/>
            <rect x="256" y="0" width="2" height="30" fill="#000"/><rect x="260" y="0" width="1" height="30" fill="#000"/>
            <rect x="263" y="0" width="4" height="30" fill="#000"/><rect x="269" y="0" width="2" height="30" fill="#000"/>
            <rect x="273" y="0" width="3" height="30" fill="#000"/><rect x="278" y="0" width="1" height="30" fill="#000"/>
            <rect x="281" y="0" width="2" height="30" fill="#000"/><rect x="285" y="0" width="4" height="30" fill="#000"/>
            <rect x="291" y="0" width="2" height="30" fill="#000"/><rect x="295" y="0" width="3" height="30" fill="#000"/>
          </svg>
          <div class="barcode-text">330000025</div>
        </div>

        <!-- 签章区 -->
        <div class="card-footer">
          <div class="footer-item">
            <div class="footer-label">操作人</div>
            <div class="footer-blank"></div>
          </div>
          <div class="footer-item">
            <div class="footer-label">检验员</div>
            <div class="footer-blank"></div>
          </div>
          <div class="footer-item">
            <div class="footer-label">日期</div>
            <div class="footer-blank"></div>
          </div>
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
  document.title = '前工序完工流转卡'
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

.print-area { padding: 24px; display: flex; flex-direction: column; align-items: center; gap: 16px; }
.card-sheet {
  width: 420px;
  background: #fff;
  border: 1px solid #d0d0d0;
  border-radius: 4px;
  padding: 16px 18px;
  font-size: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  page-break-inside: avoid;
  break-inside: avoid;
}
.card-header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 8px; margin-bottom: 10px; }
.card-company { font-size: 10px; color: #999; }
.card-title { font-size: 15px; font-weight: 700; color: #1a1a1a; letter-spacing: 4px; margin: 4px 0 2px; }
.card-no { font-size: 11px; color: #666; font-family: monospace; }

.card-table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
.card-table td { border: 1px solid #d0d0d0; padding: 5px 8px; }
.td-label { background: #f5f5f5; color: #666; font-weight: 500; width: 72px; text-align: center; font-size: 11px; }
.td-value { color: #333; font-weight: 500; }

.card-barcode { text-align: center; margin-bottom: 10px; }
.barcode-text { font-family: 'Courier New', monospace; font-size: 11px; color: #333; letter-spacing: 2px; }

.card-footer { display: flex; border-top: 1px solid #d0d0d0; padding-top: 8px; }
.footer-item { flex: 1; text-align: center; }
.footer-label { font-size: 10px; color: #999; margin-bottom: 4px; }
.footer-blank { height: 24px; border-bottom: 1px solid #d0d0d0; margin: 0 8px; }

/* 打印样式 */
@media print {
  .toolbar { display: none !important; }
  .preview-page { background: #fff; padding: 0; }
  .print-area { padding: 12px; gap: 12px; }
  .card-sheet { border: 1px solid #aaa; box-shadow: none; }
}
</style>
