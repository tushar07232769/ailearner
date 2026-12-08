'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { chapters, getModulesByChapter } from '@/lib/course-data'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Paywall from '@/components/Paywall'
import Link from 'next/link'
import { Award, Download, Lock, CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react'

export default function CertificatePage() {
  const { user, loading } = useAuth()
  const [progress, setProgress] = useState<Record<string, boolean>>({})
  const [userName, setUserName] = useState('Your Name')
  const [certId, setCertId] = useState('CAISP-XXXXXX')
  const [certDate, setCertDate] = useState('')

  const allModuleIds = chapters.flatMap(ch =>
    getModulesByChapter(ch.id).map(m => m.id)
  )
  const completedCount = allModuleIds.filter(id => progress[id]).length
  const totalCount = allModuleIds.length
  const allComplete = completedCount === totalCount

  useEffect(() => {
    const saved = localStorage.getItem('sai-progress')
    if (saved) {
      try {
        setProgress(JSON.parse(saved))
      } catch {}
    }
    const savedName = localStorage.getItem('sai-cert-name')
    if (savedName) setUserName(savedName)
    if (user?.email) {
      const name = user.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      setUserName(name)
    }
  }, [user])

  useEffect(() => {
    if (allComplete) {
      const id = `CAISP-${Date.now().toString(36).toUpperCase().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
      setCertId(id)
      const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
      setCertDate(date)
      localStorage.setItem('sai-cert-id', id)
      localStorage.setItem('sai-cert-date', date)
    } else {
      const savedId = localStorage.getItem('sai-cert-id')
      const savedDate = localStorage.getItem('sai-cert-date')
      if (savedId) setCertId(savedId)
      if (savedDate) setCertDate(savedDate)
    }
  }, [allComplete])

  const handleDownloadCertificate = () => {
    if (!user?.hasPaid || !allComplete) return
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

    const certHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Certificate of Completion</title>
<style>
@page { size: landscape; margin: 0; }
body { margin: 0; padding: 0; font-family: Georgia, 'Times New Roman', serif; }
.cert {
  width: 1122px; height: 794px;
  background: linear-gradient(135deg, #f8f5ff 0%, #ffffff 50%, #f0f8ff 100%);
  border: 3px solid #7c3aed;
  position: relative;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 60px; box-sizing: border-box;
}
.cert::before { content: ''; position: absolute; top: 12px; left: 12px; right: 12px; bottom: 12px; border: 1px solid #c4b5fd; pointer-events: none; }
.badge-circle { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #7c3aed, #6d28d9); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
.badge-circle svg { width: 40px; height: 40px; }
.title { font-size: 14px; letter-spacing: 4px; color: #6d28d9; text-transform: uppercase; margin-bottom: 8px; }
.heading { font-size: 36px; font-weight: bold; color: #1e1b4b; margin-bottom: 8px; }
.subtitle { font-size: 16px; color: #666; margin-bottom: 30px; }
.name { font-size: 28px; font-weight: bold; color: #7c3aed; margin-bottom: 8px; border-bottom: 2px solid #c4b5fd; padding-bottom: 8px; }
.course-name { font-size: 20px; color: #333; margin-bottom: 6px; }
.course-detail { font-size: 14px; color: #666; margin-bottom: 30px; text-align: center; }
.footer { display: flex; justify-content: space-between; width: 700px; margin-top: 20px; }
.footer-item { text-align: center; }
.footer-label { font-size: 11px; color: #999; text-transform: uppercase; letter-spacing: 1px; }
.footer-value { font-size: 14px; color: #333; font-weight: bold; margin-top: 4px; }
.line { width: 200px; height: 1px; background: #ccc; margin-top: 4px; margin-bottom: 4px; }
.cert-id { position: absolute; bottom: 30px; right: 60px; font-size: 10px; color: #aaa; }
</style>
</head>
<body>
<div class="cert">
  <div class="badge-circle"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></div>
  <div class="title">Certificate of Completion</div>
  <div class="heading">AI Security Certification</div>
  <div class="subtitle">This certifies that</div>
  <div class="name">${userName}</div>
  <div class="course-name">Certified AI Security Professional (CAISP)</div>
  <div class="course-detail">Successfully completed all 8 chapters and 31 modules covering AI security architecture,<br>attacks, threat modeling, DevSecOps, governance, and compliance.</div>
  <div class="footer">
    <div class="footer-item"><div class="line"></div><div class="footer-label">Date</div><div class="footer-value">${date}</div></div>
    <div class="footer-item"><div class="line"></div><div class="footer-label">Certificate ID</div><div class="footer-value">${certId}</div></div>
  </div>
  <div class="cert-id">Verify at ai.india-consultants.com</div>
</div>
</body>
</html>`

    const blob = new Blob([certHTML], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `certificate-${userName.replace(/\s/g, '_')}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleDownloadBadge = () => {
    if (!user?.hasPaid || !allComplete) return
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    const badgeSVG = `<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#7c3aed"/><stop offset="100%" style="stop-color:#6d28d9"/></linearGradient>
  <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#c4b5fd"/><stop offset="100%" style="stop-color:#a78bfa"/></linearGradient>
</defs>
<circle cx="150" cy="150" r="140" fill="url(#bg)" stroke="url(#ring)" stroke-width="4"/>
<circle cx="150" cy="150" r="120" fill="none" stroke="#ddd6fe" stroke-width="1" stroke-dasharray="3,3"/>
<text x="150" y="100" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold" letter-spacing="2">CERTIFIED</text>
<text x="150" y="125" text-anchor="middle" fill="white" font-family="Arial" font-size="18" font-weight="bold">AI SECURITY</text>
<text x="150" y="148" text-anchor="middle" fill="white" font-family="Arial" font-size="18" font-weight="bold">PROFESSIONAL</text>
<line x1="90" y1="170" x2="210" y2="170" stroke="#ddd6fe" stroke-width="1"/>
<text x="150" y="190" text-anchor="middle" fill="#ddd6fe" font-family="Arial" font-size="12">${userName}</text>
<text x="150" y="210" text-anchor="middle" fill="#c4b5fd" font-family="Arial" font-size="10">${date}</text>
<text x="150" y="230" text-anchor="middle" fill="#c4b5fd" font-family="Arial" font-size="9" letter-spacing="1">ID: ${certId}</text>
</svg>`

    const blob = new Blob([badgeSVG], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `badge-${userName.replace(/\s/g, '_')}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  // PAYMENT GATE: Not logged in → sign up prompt
  if (!loading && !user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#0f172a] text-slate-100 flex items-center justify-center">
          <div className="max-w-md mx-auto text-center px-6 py-20">
            <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-8 h-8 text-slate-500" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Sign In Required</h1>
            <p className="text-slate-400 text-sm mb-8">You need to be signed in and enrolled to access the certificate page. Complete all modules after payment to earn your CAISP credential.</p>
            <div className="flex flex-col gap-3">
              <Link href="/signup" className="w-full py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all text-center">
                Get Started • ₹3,999
              </Link>
              <Link href="/login" className="text-slate-400 hover:text-white text-sm">
                Already enrolled? Sign in →
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  // PAYMENT GATE: Logged in but hasn't paid → show Paywall
  if (!loading && user && !user.hasPaid) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#0f172a] text-slate-100">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
            <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-8 h-8 text-slate-500" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Enrollment Required</h1>
            <p className="text-slate-400 text-sm mb-8">You need to enroll in the CAISP course to access the certificate and digital badge. Complete your payment to unlock all 31 modules, hands-on labs, and your certification credential.</p>
            <Paywall />
          </div>
        </div>
        <Footer />
      </>
    )
  }

  // PAID USER: Show full certificate page
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#0f172a] text-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Certificate & Badge</h2>
            <h1 className="text-3xl font-extrabold text-white">Your CAISP Credential</h1>
            <p className="text-slate-400 text-sm">Complete all {totalCount} modules to earn your printable certificate and downloadable digital badge.</p>
          </div>

          {/* Progress Bar */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-800 p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Course Progress</h3>
              <span className="text-sm text-slate-400">{completedCount} / {totalCount} modules</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-3 mb-4 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full h-3 transition-all duration-500" style={{ width: `${(completedCount / totalCount) * 100}%` }} />
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {chapters.map(ch => {
                const chModules = getModulesByChapter(ch.id)
                const chComplete = chModules.filter(m => progress[m.id]).length
                const chTotal = chModules.length
                return (
                  <div key={ch.id} className="text-center">
                    <div className={`text-xs font-medium ${chComplete === chTotal ? 'text-emerald-400' : chComplete > 0 ? 'text-purple-400' : 'text-slate-500'}`}>
                      Ch {ch.number}
                    </div>
                    <div className="text-xs text-slate-500">{chComplete}/{chTotal}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Certificate + Badge Preview (like MCP site) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Certificate Preview Card */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700 relative">
              <div className="h-2 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600"></div>
              <div className="p-8 relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                  <span className="text-8xl font-black tracking-widest">CAISP</span>
                </div>
                <div className="relative z-10 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-extrabold text-lg text-slate-900">Secure AI Academy</span>
                  </div>
                  <p className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-1">Certificate of Completion</p>
                  <p className="text-[10px] text-slate-400 mb-6">This certifies that</p>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{allComplete ? userName : 'Your Name'}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto mb-6">
                    has successfully completed all {totalCount} modules across {chapters.length} chapters of the Certified AI Security Professional (CAISP) course.
                  </p>
                  <div className="flex items-center justify-center gap-6 mb-6">
                    <div>
                      <p className="text-lg font-bold text-purple-600">{totalCount}</p>
                      <p className="text-[10px] text-slate-500 uppercase">Modules</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div>
                      <p className="text-lg font-bold text-blue-600">40h</p>
                      <p className="text-[10px] text-slate-500 uppercase">Hours</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div>
                      <p className="text-lg font-bold text-green-600">{chapters.length}</p>
                      <p className="text-[10px] text-slate-500 uppercase">Chapters</p>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-4 flex justify-between text-left max-w-xs mx-auto">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Date</p>
                      <p className="text-xs font-semibold text-slate-700">{allComplete ? (certDate || 'Pending') : '—'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase">Cert ID</p>
                      <p className="text-xs font-mono text-slate-700">{allComplete ? certId : 'CAISP-XXXXXX'}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gradient-to-r from-blue-600 via-pink-500 to-purple-600"></div>
            </div>

            {/* Badge + Actions */}
            <div className="space-y-6">
              {/* Badge Preview */}
              <div className="bg-slate-800/40 rounded-2xl border border-slate-700 p-8 text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="relative w-40 h-40 mb-4">
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <defs>
                        <linearGradient id="badgeBg" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7c3aed" />
                          <stop offset="100%" stopColor="#6d28d9" />
                        </linearGradient>
                        <linearGradient id="badgeRing" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#c4b5fd" />
                          <stop offset="100%" stopColor="#a78bfa" />
                        </linearGradient>
                      </defs>
                      <circle cx="100" cy="100" r="92" fill="url(#badgeBg)" stroke="url(#badgeRing)" strokeWidth="4" />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#ddd6fe" strokeWidth="1" strokeDasharray="3,3" />
                      <text x="100" y="70" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="14" fontWeight="bold" letterSpacing="2">CERTIFIED</text>
                      <text x="100" y="92" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="18" fontWeight="bold">AI SECURITY</text>
                      <text x="100" y="112" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="18" fontWeight="bold">PROFESSIONAL</text>
                      <line x1="60" y1="130" x2="140" y2="130" stroke="#ddd6fe" strokeWidth="1" />
                      <text x="100" y="148" textAnchor="middle" fill="#ddd6fe" fontFamily="Arial" fontSize="11">{allComplete ? userName : 'Locked'}</text>
                      <text x="100" y="165" textAnchor="middle" fill="#c4b5fd" fontFamily="Arial" fontSize="9" letterSpacing="1">{allComplete ? certId : 'Complete to unlock'}</text>
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-white">CAISP Digital Badge</p>
                  <p className="text-xs text-slate-400">Self-hosted · Downloadable SVG</p>
                </div>
              </div>

              {/* Features list */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 bg-slate-800/30 rounded-lg border border-slate-800 px-3 py-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300">Share on LinkedIn</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/30 rounded-lg border border-slate-800 px-3 py-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300">Self-verified badge</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/30 rounded-lg border border-slate-800 px-3 py-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300">Lifetime Verification</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/30 rounded-lg border border-slate-800 px-3 py-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300">Add to Resume</span>
                </div>
              </div>

              {/* How it works */}
              <div className="bg-slate-800/20 rounded-xl border border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-300 mb-2">How the badge works:</p>
                <ol className="space-y-1.5 text-xs text-slate-500">
                  <li><span className="text-purple-400 font-semibold">1.</span> Complete all {totalCount} course modules</li>
                  <li><span className="text-purple-400 font-semibold">2.</span> Your certificate is generated instantly</li>
                  <li><span className="text-purple-400 font-semibold">3.</span> Download your SVG badge with one click</li>
                  <li><span className="text-purple-400 font-semibold">4.</span> Share on LinkedIn, GitHub, or your resume</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Download / Locked Section */}
          <div className="mt-10">
            {allComplete ? (
              <div className="bg-slate-800/50 rounded-2xl border border-emerald-500/30 p-8 text-center">
                <div className="w-16 h-16 bg-emerald-950/60 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Congratulations!</h2>
                <p className="text-slate-400 mb-6">You&apos;ve completed all {totalCount} modules. Download your certificate and badge below.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={handleDownloadCertificate} className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/25">
                    <Download className="w-5 h-5" /> Download Certificate
                  </button>
                  <button onClick={handleDownloadBadge} className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold transition-all flex items-center justify-center gap-2">
                    <Award className="w-5 h-5 text-purple-400" /> Download Badge
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 rounded-2xl border border-slate-800 p-8 text-center">
                <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-slate-500" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Certificate Locked</h2>
                <p className="text-slate-400 mb-2">Complete all {totalCount} modules to unlock your certificate and digital badge.</p>
                <p className="text-sm text-slate-500 mb-6">{totalCount - completedCount} modules remaining</p>
                <Link href="/chapter1" className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-500 hover:to-blue-500 transition-all">
                  Continue Learning →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
