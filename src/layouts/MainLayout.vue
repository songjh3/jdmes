<template>
  <a-layout class="main-layout">
    <Sidebar />
    <a-layout>
      <HeaderBar />
      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup >
import Sidebar from './components/Sidebar.vue'
import HeaderBar from './components/HeaderBar.vue'
</script>

<style scoped lang="less">
.main-layout {
  min-height: 100vh;
}
.layout-content {
  margin: 16px;
  min-height: calc(100vh - 96px);
  background: #f5f5f5;
  border-radius: 6px;
  overflow-y: auto;
}
</style>