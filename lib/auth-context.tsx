"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface AuthContextType {
  isAuthenticated: boolean
  username: string | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState<string | null>(null)

  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated")
    const storedUsername = localStorage.getItem("username")
    if (storedAuth === "true" && storedUsername) {
      setIsAuthenticated(true)
      setUsername(storedUsername)
    }
  }, [])

  const login = (inputUsername: string, inputPassword: string): boolean => {
    if (inputUsername === "admin@jis" && inputPassword === "12345") {
      setIsAuthenticated(true)
      setUsername(inputUsername)
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("username", inputUsername)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUsername(null)
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("username")
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
