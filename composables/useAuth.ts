export const useAuth = () => {
  const token = useState<string | null>("token", () => null)

  const login = (value: string) => {
    token.value = value
    if (import.meta.client) {
      localStorage.setItem("token", value)
    }
  }

  const logout = () => {
    token.value = null
    if (import.meta.client) {
      localStorage.removeItem("token")
    }
  }

  const loadFromStorage = () => {
    if (import.meta.client) {
      const stored = localStorage.getItem("token")
      if (stored) token.value = stored
    }
  }

  return { token, login, logout, loadFromStorage }
}
