<template>
  <div class="mobile-page">
    <a-empty :description="desc" :image-style="{height:'120px'}">
      <template #image><div style="font-size:80px;opacity:0.3">🚧</div></template>
      <a-button type="primary" @click="$router.back()">返回首页</a-button>
    </a-empty>
  </div>
</template>
<script setup>
const props = defineProps({ desc: { type: String, default: '功能开发中' } })
</script>
<style scoped>
.mobile-page { display: flex; align-items: center; justify-content: center; min-height: 60vh; }
</style>
