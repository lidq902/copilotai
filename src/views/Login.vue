<template>
  <div style="width: 380px; margin: 120px auto;">
    <el-card>
      <h2 style="text-align:center; margin-bottom:20px;">登录</h2>
      <el-form :model="form" :rules="rules" ref="loginForm" label-position="left">
        <el-form-item label="账号" prop="username">
          <el-input v-model="form.username" autocomplete="username" />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" autocomplete="current-password" />
        </el-form-item>

        <el-form-item>
          <el-checkbox v-model="form.remember">记住我</el-checkbox>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" :loading="loading" @click="onSubmit">登录</el-button>
          <el-button type="text" @click="fillDemo">使用演示账号</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { login } from '../services/auth'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const loginForm = ref(null)
    const loading = ref(false)
    const form = ref({ username: '', password: '', remember: true })

    const rules = {
      username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
      password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
    }

    function onSubmit() {
      loginForm.value.validate(async valid => {
        if (!valid) return
        loading.value = true
        try {
          await login(form.value.username, form.value.password)
          const redirect = route.query.redirect || '/'
          router.replace(redirect)
        } catch (err) {
          ElMessage.error(err.message || '登录失败')
        } finally {
          loading.value = false
        }
      })
    }

    function fillDemo() {
      form.value.username = 'admin'
      form.value.password = 'password'
    }

    return { form, rules, loginForm, onSubmit, loading, fillDemo }
  }
}
</script>
