"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminLoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // TODO: Implement actual login logic here
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="admin-login-container relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-200 via-blue-100 to-blue-50">
      {/* Geometric background pattern - top right shapes */}
      <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-300 opacity-20 blur-3xl" />
      <div className="absolute -right-40 top-40 h-80 w-80 transform bg-blue-400 opacity-10 blur-3xl" />
      
      {/* Geometric background pattern - bottom left shapes */}
      <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-blue-300 opacity-20 blur-3xl" />

      {/* Circuit-like elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-10 top-10 h-3 w-3 rounded-full bg-blue-400 opacity-40" />
        <div className="absolute left-20 top-20 h-2 w-2 rounded-full bg-blue-400 opacity-30" />
        <div className="absolute right-20 bottom-32 h-4 w-4 rounded-full bg-blue-400 opacity-40" />
        <div className="absolute right-10 bottom-20 h-2 w-2 rounded-full bg-blue-400 opacity-30" />
        <div className="absolute left-1/3 bottom-1/4 h-3 w-3 rounded-full bg-blue-400 opacity-35" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src="/acm-logo.jpg"
            alt="ACM JIS University Student Chapter"
            className="h-40 w-40 rounded-full bg-white p-4 shadow-lg"
          />
        </div>

        {/* Login form card */}
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username field */}
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="login-input w-full rounded-lg border-2 border-blue-400 px-4 py-3 text-sm placeholder-gray-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-0"
              />
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-input w-full rounded-lg border-2 border-blue-400 px-4 py-3 text-sm placeholder-gray-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-0"
              />
            </div>

            {/* Login button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="login-button w-full bg-blue-600 px-6 py-3 text-base font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
            >
              {isLoading ? "Logging in..." : "LOG IN"}
            </Button>
          </form>

          {/* Footer links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1 text-center text-sm">
            <Link
              href="/admin/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Username / Password?
            </Link>
            <span className="text-gray-400">/</span>
            <Link
              href="/admin/register"
              className="text-blue-600 hover:underline"
            >
              Create New Account
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-login-container {
          background: linear-gradient(135deg, #b3d9f2 0%, #87ceeb 25%, #add8e6 50%, #e0f4ff 100%);
        }

        .login-input::placeholder {
          color: #999;
        }

        .login-button {
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  )
}
