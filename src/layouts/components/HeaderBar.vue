<template>
  <a-layout-header class="header">
    <div class="header-left">
      <MenuFoldOutlined v-if="!collapsed" class="trigger" @click="toggle" />
      <MenuUnfoldOutlined v-else class="trigger" @click="toggle" />
      <a-breadcrumb>
        <a-breadcrumb-item>MES制造执行系统</a-breadcrumb-item>
        <a-breadcrumb-item>{{ pageTitle }}</a-breadcrumb-item>
      </a-breadcrumb>
    </div>
    <div class="header-right">
      <span class="current-time">{{ currentTime }}</span>
      <a-tooltip placement="bottom" title="在前工序报工、总装过站、质检报检、安灯呼叫等10项移动功能">
        <a href="#/mobile" target="_blank" class="mobile-link">
          <mobile-outlined />
          <span class="mobile-link-text">移动端</span>
        </a>
      </a-tooltip>
      <a-dropdown>
        <a class="user-info" @click.prevent>
          <user-outlined />
          <span>管理员</span>
          <down-outlined />
        </a>
        <template #overlay>
          <a-menu>
            <a-menu-item><user-outlined />个人中心</a-menu-item>
            <a-menu-item><setting-outlined />系统设置</a-menu-item>
            <a-menu-divider />
            <a-menu-item @click="onLogout"><logout-outlined />退出登录</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </a-layout-header>
</template>

<script setup >
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DownOutlined,
  MobileOutlined,
} from '@ant-design/icons-vue'
import dayjs from 'dayjs'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()
const collapsed = computed(() => appStore.collapsed)
const currentTime = ref('')
let timer = null

const pageTitle = computed(() => {
  return route.meta?.title || 'MES生产管理系统'
})

function toggle() {
  appStore.toggleCollapsed()
}

function onLogout() {
  userStore.logout()
  window.location.hash = '#/login'
}

onMounted(() => {
  currentTime.value = dayjs().format('YYYY年MM月DD日 HH:mm:ss')
  timer = setInterval(() => {
    currentTime.value = dayjs().format('YYYY年MM月DD日 HH:mm:ss')
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="less">
.header {
  background: #fff !important;
  padding: 0 24px;
  height: 64px;
  line-height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .trigger {
    font-size: 18px;
    cursor: pointer;
    transition: color 0.3s;
    &:hover {
      color: #1890ff;
    }
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .current-time {
    font-size: 14px;
    color: #8c8c8c;
  }
  .user-info {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #333;
    cursor: pointer;
  }
  .mobile-link {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #595959;
    font-size: 13px;
    padding: 4px 8px;
    border: none;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.3s;
    &:hover { background: #f0f0f0; color: #1890ff; }
    .mobile-link-text { font-weight: 500; }
  }
}
</style>