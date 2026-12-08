'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { normalizeIdentifier } from '@/lib/identifier'

export interface AuthUser {
  identifier: string
  firstName?: string
  lastName?: string
  email?: string
  mobile?: string
  role?: string
  hasPaid: boolean
  paymentId?: string
  provider?: string
  marketingOptIn?: boolean
}

export interface RegisterData {
  identifier: string
  password: string
  firstName: string
  lastName: string
  role: string
  termsAccepted: boolean
  marketingOptIn?: boolean
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  login: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
  setPaid: (paymentId: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('sai_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('sai_user')
      }
    }

    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.ok && data.identifier) {
          const authUser: AuthUser = {
            identifier: data.identifier,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            mobile: data.mobile,
            role: data.role,
            hasPaid: data.hasPaid,
            paymentId: data.paymentId,
            provider: data.provider,
            marketingOptIn: data.marketingOptIn,
          }
          setUser(authUser)
          localStorage.setItem('sai_user', JSON.stringify(authUser))
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const login = async (identifier: string, password: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      })
      const data = await res.json()
      if (!data.ok) return { ok: false, error: data.error }

      const authUser: AuthUser = {
        identifier: data.identifier,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        mobile: data.mobile,
        role: data.role,
        hasPaid: data.hasPaid,
        paymentId: data.paymentId,
        provider: data.provider || 'password',
      }
      setUser(authUser)
      localStorage.setItem('sai_user', JSON.stringify(authUser))
      return { ok: true }
    } catch {
      return { ok: false, error: 'Network error. Please try again.' }
    }
  }

  const register = async (data: RegisterData): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (!result.ok) return { ok: false, error: result.error }

      const authUser: AuthUser = {
        identifier: result.identifier,
        firstName: result.firstName,
        lastName: result.lastName,
        role: result.role,
        hasPaid: false,
        provider: 'password',
      }
      setUser(authUser)
      localStorage.setItem('sai_user', JSON.stringify(authUser))
      return { ok: true }
    } catch {
      return { ok: false, error: 'Network error. Please try again.' }
    }
  }

  const logout = () => {
    fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    setUser(null)
    localStorage.removeItem('sai_user')
    localStorage.removeItem('sai-progress')
  }

  const setPaid = (paymentId: string) => {
    if (user) {
      const updated = { ...user, hasPaid: true, paymentId }
      setUser(updated)
      localStorage.setItem('sai_user', JSON.stringify(updated))
      fetch('/api/auth/update-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId }),
      }).catch(() => {})
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setPaid }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
