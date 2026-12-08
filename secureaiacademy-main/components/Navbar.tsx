'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Shield, Menu } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-blue-600 to-teal-400 p-0.5 shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-extrabold text-lg tracking-tight text-white">Secure AI</span>
                <span className="font-extrabold text-lg tracking-tight text-purple-400">Academy</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">SECURITY CERTIFICATION</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Home</Link>
            <Link href="/learn" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Course Reader</Link>
            <Link href="/#curriculum" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Curriculum</Link>
            <Link href="/labs" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Labs</Link>
            {user?.hasPaid && (
              <Link href="/certificate" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Certificate</Link>
            )}
            <Link href="/glossary" className="text-slate-300 hover:text-purple-400 text-sm font-medium transition-colors">Glossary</Link>
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-slate-300 text-sm">{user?.firstName ?? user?.identifier?.split("@")[0] ?? user?.email}</span>
                {user.hasPaid && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 font-medium">Enrolled</span>
                )}
                <button onClick={logout} className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Sign In</Link>
                <Link href="/signup" className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-600/30 transition-all">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/learn" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Course Reader</Link>
            <Link href="/#curriculum" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Curriculum</Link>
            <Link href="/labs" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Labs</Link>
            {user?.hasPaid && (
              <Link href="/certificate" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Certificate</Link>
            )}
            <Link href="/glossary" className="block text-slate-300 hover:text-purple-400 text-sm font-medium" onClick={() => setMobileOpen(false)}>Glossary</Link>
            {user ? (
              <button onClick={logout} className="block text-slate-300 hover:text-white text-sm font-medium">Logout</button>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link href="/login" className="flex-1 text-center py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-medium" onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link href="/signup" className="flex-1 text-center py-2 rounded-lg bg-purple-600 text-white text-sm font-semibold" onClick={() => setMobileOpen(false)}>Get Started</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
