<template>
  <div class="phone-frame-wrapper">
    <div class="phone-frame">
      <!-- 手机顶部刘海 -->
      <div class="phone-notch">
        <div class="notch-dot"></div>
      </div>
      <div class="mobile-layout">
        <div class="mobile-header">
          <div class="mobile-header-left">
            <router-link v-if="route.meta.back" to="#" class="back-btn" @click.prevent="$router.back()">
              <left-outlined />
            </router-link>
            <span class="mobile-title">{{ route.meta.title || 'MES移动端' }}</span>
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
      <!-- 手机底部home条 -->
      <div class="phone-home-bar"></div>
    </div>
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
/* ===== 手机外壳（桌面端预览） ===== */
.phone-frame-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}
.phone-frame {
  width: 393px;
  height: 852px;
  background: #1c1c1e;
  border-radius: 48px;
  padding: 18px 8px;
  box-shadow:
    0 0 0 2px #333,
    0 0 0 4px #222,
    0 20px 60px rgba(0,0,0,0.5),
    0 0 40px rgba(0,100,255,0.1);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
/* 刘海 */
.phone-notch {
  height: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-shrink: 0;
}
.phone-notch::before {
  content: '';
  width: 120px;
  height: 26px;
  background: #000;
  border-radius: 0 0 16px 16px;
  position: absolute;
  top: 0;
}
.notch-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1a1a2e;
  position: absolute;
  top: 10px;
  z-index: 1;
}
/* 底部home条 */
.phone-home-bar {
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.phone-home-bar::after {
  content: '';
  width: 120px;
  height: 4px;
  background: #3a3a3c;
  border-radius: 2px;
}
/* ===== 手机屏内布局 ===== */
.mobile-layout {
  flex: 1;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  border-radius: 4px;
  overflow: hidden;
}
.mobile-header {
  height: 50px;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}
.mobile-header-left { display: flex; align-items: center; gap: 8px; }
.back-btn { color: #fff; font-size: 18px; text-decoration: none; }
.mobile-title { font-size: 17px; font-weight: 600; }
.mobile-header-right { display: flex; align-items: center; }
.user-trigger { display: flex; align-items: center; gap: 4px; color: rgba(255,255,255,0.9); font-size: 13px; cursor: pointer; padding: 4px 8px; border-radius: 4px; }
.user-trigger:hover { background: rgba(255,255,255,0.15); }
.mobile-body { flex: 1; padding: 12px; overflow-y: auto; }

/* ===== 真机适配：手机端去掉外壳 ===== */
@media (max-width: 480px) {
  .phone-frame-wrapper {
    padding: 0;
    background: #f5f5f5;
    min-height: 100vh;
    align-items: stretch;
  }
  .phone-frame {
    width: 100%;
    height: 100vh;
    border-radius: 0;
    padding: 0;
    box-shadow: none;
    background: transparent;
    overflow: visible;
  }
  .phone-notch,
  .phone-home-bar { display: none; }
  .mobile-layout { border-radius: 0; }
}
</style>
