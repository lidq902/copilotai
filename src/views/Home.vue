<template>
  <div style="padding: 40px;">
    <el-card>
      <h2>欢迎来到受保护页面</h2>
      <p>这是一个受保护的首页示例，只有登录后可见。</p>
      <el-button type="primary" @click="logout">退出登录</el-button>
    </el-card>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import { removeToken } from '../services/auth'

export default {
  name: 'Home',
  setup() {
    const router = useRouter()
    function logout() {
      removeToken()
      router.push({ name: 'Login' })
    }
    return { logout }
  }
}
</script>
