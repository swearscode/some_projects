import { createContext, useEffect, useState } from "react"
import {
  getItem,
  saveItem
} from "../services/storage.service"

export const AuthContext = createContext(null)

const USERS_KEY = "auth_users"
const CURRENT_USER_KEY = "auth_current_user"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userId = getItem(CURRENT_USER_KEY)
    const users = getItem(USERS_KEY) || []
    const u = users.find(x => x.id === userId) || null
    setUser(u)
    setLoading(false)
  }, [])

  function signup(email, password) {
    const key = (email || "").trim().toLowerCase()
    if (!key || !password) {
      throw new Error("Email and password required")
    }

    const users = getItem(USERS_KEY) || []

    if (users.find(u => u.email === key)) {
      throw new Error("User already exists")
    }

    const u = {
      id: crypto.randomUUID(),
      email: key,
      password
    }

    saveItem(USERS_KEY, [...users, u])
    saveItem(CURRENT_USER_KEY, u.id)
    setUser(u)

    return u
  }

  function login(email, password) {
    const key = (email || "").trim().toLowerCase()
    const users = getItem(USERS_KEY) || []

    const u = users.find(
      x => x.email === key && x.password === password
    )

    if (!u) throw new Error("Invalid credentials")

    saveItem(CURRENT_USER_KEY, u.id)
    setUser(u)

    return u
  }

  function logout() {
    saveItem(CURRENT_USER_KEY, null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, signup, login, logout }}
    >
      {!loading && children}
    </AuthContext.Provider>
  )
}
