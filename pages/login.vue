<script setup lang="ts">
import { ElMessage } from "element-plus";
const { login } = useAuth();

const username = ref("");
const password = ref("");

const handleLogin = () => {
  if (username.value && password.value) {
    login("dummy-token");
    ElMessage.success("Login successful 🎉");
    navigateTo("/dashboard");
  } else {
    ElMessage.error("Please enter username and password");
  }
};
</script>

<template>
  <div style="max-width: 400px; margin: 100px auto">
    <el-card>
      <h2>Login</h2>
      <el-form>
        <el-form-item label="Username">
          <el-input v-model="username" />
        </el-form-item>
        <el-form-item label="Password">
          <el-input v-model="password" type="password" show-password />
        </el-form-item>
        <el-button type="primary" @click="handleLogin" style="width: 100%">
          Login
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>
