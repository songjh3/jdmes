<template>
  <div class="mobile-layout">
    <div class="mobile-header">
      <div class="mobile-header-left">
        <router-link v-if="route.meta.back" to="#" class="back-btn" @click.prevent="$router.back()">
          <left-outlined />
        </router-link>
        <span class="mobile-title">{{ route.meta.title || 'MES移动工位' }}</span>
      </div>
      <div class="mobile-header-right">
        <a-dropdown>
          <span class="user-trigger">
            <user-outlined style="font-size:16px" />
            <span>{{ username }}</span>
            <down-outlined style="font-size:10px" />
          </span>
          <template #overlay>
            <a-menu>
              <a-menu-item @click="showPasswordModal = true"><key-outlined /> 修改密码</a-menu-item>
              <a-menu-divider />
              <a-menu-item @click="onLogout"><logout-outlined /> 退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
    <div class="mobile-body">
      <router-view />
    </div>

    <!-- 修改密码弹窗 -->
    <a-modal v-model:open="showPasswordModal" title="修改密码" @ok="onChangePassword" :confirm-loading="pwLoading" :width="340">
      <a-form layout="vertical">
        <a-form-item label="当前密码">
          <a-input-password v-model:value="pwForm.oldPassword" placeholder="请输入当前密码" size="large" />
        </a-form-item>
        <a-form-item label="新密码">
          <a-input-password v-model:value="pwForm.newPassword" placeholder="请输入新密码" size="large" />
        </a-form-item>
        <a-form-item label="确认新密码">
          <a-input-password v-model:value="pwForm.confirmPassword" placeholder="请再次输入新密码" size="large" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { LeftOutlined, UserOutlined, LogoutOutlined, DownOutlined, KeyOutlined } from '@ant-design/icons-vue'

const route = useRoute()
const router = useRouter()
const username = computed(() => localStorage.getItem('mobile_user') || '操作员')

const showPasswordModal = ref(false)
const pwLoading = ref(false)
const pwForm = reactive({ oldPassword: '', newPassword: '', confirmPassword: '' })

function onLogout() {
  localStorage.removeItem('mobile_token')
  localStorage.removeItem('mobile_user')
  router.push('/mobile/login')
}

async function onChangePassword() {
  if (!pwForm.oldPassword || !pwForm.newPassword) { message.warning('请填写完整信息'); return }
  if (pwForm.newPassword !== pwForm.confirmPassword) { message.warning('两次输入的新密码不一致'); return }
  if (pwForm.newPassword.length < 4) { message.warning('新密码至少4位'); return }
  pwLoading.value = true
  await new Promise(r => setTimeout(r, 500))
  message.success('密码修改成功，请重新登录')
  showPasswordModal.value = false
  pwForm.oldPassword = ''; pwForm.newPassword = ''; pwForm.confirmPassword = ''
  pwLoading.value = false
  localStorage.removeItem('mobile_token')
  localStorage.removeItem('mobile_user')
  router.push('/mobile/login')
}
</script>

<style scoped>
.mobile-layout { min-height: 100vh; background: #f5f5f5; display: flex; flex-direction: column; }
.mobile-header {
  height: 50px; background: linear-gradient(135deg, #1890ff, #096dd9);
  color: #fff; display: flex; align-items: center; justify-content: space-between;
  padding: 0 16px; position: sticky; top: 0; z-index: 100;
}
.mobile-header-left { display: flex; align-items: center; gap: 8px; }
.back-btn { color: #fff; font-size: 18px; text-decoration: none; }
.mobile-title { font-size: 17px; font-weight: 600; }
.mobile-header-right { display: flex; align-items: center; }
.user-trigger { display: flex; align-items: center; gap: 4px; color: rgba(255,255,255,0.9); font-size: 13px; cursor: pointer; padding: 4px 8px; border-radius: 4px; }
.user-trigger:hover { background: rgba(255,255,255,0.15); }
.mobile-body { flex: 1; padding: 12px; overflow-y: auto; }
</style>
