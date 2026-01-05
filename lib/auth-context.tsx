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
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Initialize from localStorage if available
    if (typeof window !== "undefined") {
      const storedAuth = localStorage.getItem("isAuthenticated")
      return storedAuth === "true"
    }
    return false
  })
  const [username, setUsername] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("username")
    }
    return null
  })

  useEffect(() => {
    // Sync with localStorage changes
    const storedAuth = localStorage.getItem("isAuthenticated")
    const storedUsername = localStorage.getItem("username")
    if (storedAuth === "true" && storedUsername) {
      setIsAuthenticated(true)
      setUsername(storedUsername)
    } else {
      setIsAuthenticated(false)
      setUsername(null)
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
