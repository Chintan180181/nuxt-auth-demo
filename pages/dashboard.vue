<script setup lang="ts">
definePageMeta({ middleware: "auth" })
const { logout } = useAuth()

const handleLogout = () => {
  logout()
  navigateTo("/login")
}
</script>

<template>
  <div style="padding: 20px;">
    <el-card>
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in 🎉</p>
      <el-button type="danger" @click="handleLogout">Logout</el-button>
    </el-card>
  </div>
</template>
