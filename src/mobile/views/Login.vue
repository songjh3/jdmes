<template>
  <div class="mobile-login">
    <div class="login-logo">
      <div class="logo-icon"><setting-outlined /></div>
      <h1>MES 移动工位</h1>
      <p>制造执行系统 · 移动端</p>
    </div>
    <div class="login-form">
      <a-form layout="vertical">
        <a-form-item>
          <a-input v-model:value="form.username" size="large" placeholder="用户名">
            <template #prefix><user-outlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item>
          <a-input-password v-model:value="form.password" size="large" placeholder="密码">
            <template #prefix><lock-outlined /></template>
          </a-input-password>
        </a-form-item>
        <a-button type="primary" block size="large" :loading="loading" @click="onLogin" style="height:48px;font-size:16px">
          登 录
        </a-button>
      </a-form>
      <div class="login-tip">默认账号: admin / admin</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { UserOutlined, LockOutlined, SettingOutlined } from '@ant-design/icons-vue'

const router = useRouter()
const loading = ref(false)
const form = reactive({ username: 'admin', password: 'admin' })

onMounted(() => {
  // 已登录则自动跳转首页
  if (localStorage.getItem('mobile_token')) {
    router.replace('/mobile/home')
  }
})

async function onLogin() {
  if (!form.username || !form.password) { message.warning('请输入用户名和密码'); return }
  loading.value = true
  await new Promise(r => setTimeout(r, 500))
  if (form.username === 'admin' && form.password === 'admin') {
    localStorage.setItem('mobile_token', 'ok')
    localStorage.setItem('mobile_user', form.username)
    message.success('登录成功')
    router.push('/mobile/home')
  } else {
    message.error('用户名或密码错误')
  }
  loading.value = false
}
</script>

<style scoped>
.mobile-login {
  min-height: 100vh;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 50%, #003a8c 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
}
.login-logo {
  text-align: center;
  color: #fff;
  margin-bottom: 40px;
}
.logo-icon {
  width: 72px; height: 72px; border-radius: 20px;
  background: rgba(255,255,255,0.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 36px; margin: 0 auto 16px;
  backdrop-filter: blur(10px);
}
.login-logo h1 { font-size: 24px; margin: 0; font-weight: 700; }
.login-logo p { font-size: 13px; opacity: 0.7; margin: 6px 0 0; }
.login-form {
  width: 100%; max-width: 360px;
  background: #fff; border-radius: 16px; padding: 32px 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
}
.login-tip { text-align: center; font-size: 12px; color: #999; margin-top: 16px; }
</style>
