'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Shield, Mail, Lock, Loader2, Eye, EyeOff, User, Phone, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState<'student' | 'working_professional'>('student')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [marketingOptIn, setMarketingOptIn] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [socialLoading, setSocialLoading] = useState<string | null>(null)

  const isEmail = identifier.includes('@')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }
    if (!termsAccepted) {
      setError('You must accept the Terms & Conditions to continue')
      return
    }
    setLoading(true)
    const result = await register({
      identifier,
      password,
      firstName,
      lastName,
      role,
      termsAccepted,
      marketingOptIn,
    })
    setLoading(false)
    if (result.ok) {
      router.push('/')
    } else {
      setError(result.error || 'Registration failed')
    }
  }

  const handleSocialSignIn = (provider: string) => {
    setSocialLoading(provider)
    window.location.href = `/api/auth/oauth/${provider}`
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700 p-8">
          {/* Header */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-3 border border-slate-700">
              <Shield className="w-7 h-7 text-purple-400" />
            </div>
            <h1 className="text-2xl font-bold text-white">Create Account</h1>
            <p className="text-sm text-slate-400 mt-1">Start learning AI security today. Chapter 1 is free!</p>
          </div>

          {/* Social Sign-in */}
          <div className="space-y-3 mb-6">
            <button
              type="button"
              onClick={() => handleSocialSignIn('google')}
              disabled={!!socialLoading}
              className="w-full flex items-center justify-center gap-3 border border-slate-600 rounded-lg py-2.5 px-4 text-sm font-medium text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-50"
            >
              {socialLoading === 'google' ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              )}
              Sign up with Google
            </button>

            <button
              type="button"
              onClick={() => handleSocialSignIn('microsoft')}
              disabled={!!socialLoading}
              className="w-full flex items-center justify-center gap-3 border border-slate-600 rounded-lg py-2.5 px-4 text-sm font-medium text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-50"
            >
              {socialLoading === 'microsoft' ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <svg className="w-5 h-5" viewBox="0 0 23 23">
                  <path fill="#F25022" d="M1 1h10v10H1z" />
                  <path fill="#7FBA00" d="M12 1h10v10H12z" />
                  <path fill="#00A4EF" d="M1 12h10v10H1z" />
                  <path fill="#FFB900" d="M12 12h10v10H12z" />
                </svg>
              )}
              Sign up with Microsoft
            </button>

            <button
              type="button"
              onClick={() => handleSocialSignIn('apple')}
              disabled={!!socialLoading}
              className="w-full flex items-center justify-center gap-3 border border-slate-600 rounded-lg py-2.5 px-4 text-sm font-medium text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-50"
            >
              {socialLoading === 'apple' ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 12.04c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.82 0-2.07-.92-3.41-.89-1.75.03-3.38 1.02-4.28 2.59-1.83 3.17-.47 7.86 1.31 10.43.87 1.26 1.91 2.67 3.26 2.62 1.31-.05 1.81-.85 3.4-.85 1.58 0 2.03.85 3.42.82 1.41-.03 2.31-1.27 3.17-2.54 1-.97 1.41-2.28 1.43-2.34-.03-.01-2.74-1.05-2.77-4.17zM14.5 5.34c.72-.87 1.21-2.08 1.08-3.28-1.04.04-2.31.69-3.05 1.56-.67.77-1.26 2-1.1 3.18 1.16.09 2.35-.59 3.07-1.46z" />
                </svg>
              )}
              Sign up with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-xs text-slate-500 font-medium">OR SIGN UP WITH EMAIL/MOBILE</span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-4 flex items-start gap-2 p-3 rounded-lg bg-red-950/30 border border-red-800 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Name Row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    placeholder="John"
                    required
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-600 bg-slate-900/50 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Last Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    placeholder="Doe"
                    required
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-600 bg-slate-900/50 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Email or Mobile */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email or Mobile Number</label>
              <div className="relative">
                {isEmail ? (
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                ) : (
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                )}
                <input
                  type="text"
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  placeholder="you@example.com or +91 98765 43210"
                  required
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-600 bg-slate-900/50 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-600 bg-slate-900/50 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-600 bg-slate-900/50 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-1.5">You are a</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                    role === 'student'
                      ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                      : 'border-slate-600 text-slate-400 hover:bg-slate-700/50'
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('working_professional')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                    role === 'working_professional'
                      ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                      : 'border-slate-600 text-slate-400 hover:bg-slate-700/50'
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  Working Professional
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="mb-3">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={e => setTermsAccepted(e.target.checked)}
                  required
                  className="mt-0.5 w-4 h-4 rounded border-slate-600 bg-slate-900 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-xs text-slate-400 leading-relaxed">
                  I accept the{' '}
                  <Link href="/terms-of-service" className="text-purple-400 hover:underline" target="_blank">
                    Terms & Conditions
                  </Link>{' '}
                  and consent to be contacted via digital mediums (email, SMS, WhatsApp) regarding this course and related products for upselling purposes.
                </span>
              </label>
            </div>

            {/* Marketing Opt-in */}
            <div className="mb-6">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={e => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-600 bg-slate-900 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-xs text-slate-400 leading-relaxed">
                  Send me newsletters, course updates, and exclusive offers (optional)
                </span>
              </label>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-2.5 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create account'}
            </button>

            <div className="text-center mt-4 text-sm">
              <span className="text-slate-400">Already have an account? </span>
              <Link href="/login" className="text-purple-400 hover:underline font-medium">Log in</Link>
            </div>
          </form>
        </div>
        <p className="text-center text-xs text-slate-500 mt-4">
          Start with Chapter 1 for free. No prerequisites except curiosity.
        </p>
      </div>
    </div>
  )
}
