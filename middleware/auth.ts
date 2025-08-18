export default defineNuxtRouteMiddleware((to) => {
  const { token, loadFromStorage } = useAuth()
  loadFromStorage();

  if (!token.value && to.path !== "/login") {
    return navigateTo("/login")
  }

  if (token.value && to.path === "/login") {
    return navigateTo("/dashboard")
  }
})
