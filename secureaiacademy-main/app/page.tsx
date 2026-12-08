'use client'

import Link from 'next/link';
import { chapters, labs } from '@/lib/course-data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/lib/auth-context';
import { Zap, CreditCard, ChevronRight, CheckCircle2, Terminal, Beaker, ShieldCheck, Download, Award, BookOpen } from 'lucide-react';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-[#0f172a] text-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900 via-[#0f172a] to-[#0f172a]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-600/15 blur-[120px] pointer-events-none rounded-full"></div>
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-blue-600/10 blur-[100px] pointer-events-none rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span>CAISP Certification 2026</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Master <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent">AI Security</span>
              <br />from Zero to Expert
            </h1>

            <p className="text-slate-300 text-lg sm:text-xl font-normal leading-relaxed">
              Become a <strong className="text-white">Certified AI Security Professional (CAISP)</strong>. Learn to defend LLM systems, identify attack surfaces, mitigate prompt injections, and enforce enterprise AI governance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/learn" className="w-full sm:w-auto py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5">
                <BookOpen className="w-5 h-5" />
                <span>Open Course Reader</span>
              </Link>
              <Link href="/signup" className="w-full sm:w-auto py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5">
                <CreditCard className="w-5 h-5" />
                <span>Enroll Now • ₹3,999</span>
              </Link>
              <Link href="/#curriculum" className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold text-center hover:border-purple-500/50 transition-all flex items-center justify-center space-x-2">
                <span>View Full Curriculum</span>
                <ChevronRight className="w-4 h-4 text-purple-400" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-slate-800/80 text-left">
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <p className="text-2xl font-bold text-purple-400">31 Modules</p>
                <p className="text-xs text-slate-400 font-medium">Across 8 Chapters</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <p className="text-2xl font-bold text-blue-400">~40 Hours</p>
                <p className="text-xs text-slate-400 font-medium">Total Content</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <p className="text-2xl font-bold text-green-400">Hands-On</p>
                <p className="text-xs text-slate-400 font-medium">Attack Lab Exercises</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <p className="text-2xl font-bold text-pink-400">₹3,999</p>
                <p className="text-xs text-slate-400 font-medium">60% Off — Limited Time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Certification Roadmap</h2>
            <p className="text-3xl font-extrabold text-white">Comprehensive 8-Chapter Curriculum</p>
            <p className="text-slate-400 text-sm">From AI security fundamentals to advanced attack chains, threat modeling, defense, DevSecOps, and governance — 31 modules aligned to all CAISP certification domains.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/learn?chapter=${ch.id}`}
                className={`bg-slate-800/50 rounded-2xl border border-slate-800 hover:border-purple-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg ${ch.number === 1 ? 'border-emerald-500/30' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/20 text-purple-400">
                        <span className="text-lg font-bold">{ch.number}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 font-medium uppercase tracking-wider">Read</span>
                    </div>
                    <span className="text-xs text-slate-400">{ch.moduleCount} modules</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{ch.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{ch.description}</p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
                  <span className="text-xs font-medium text-purple-400 uppercase tracking-wider">
                    {ch.number <= 2 ? 'Foundational' : ch.number <= 5 ? 'Advanced' : 'Expert'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Labs Section */}
      <section className="py-20 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Real-World Lab Environment</h2>
            <p className="text-3xl font-extrabold text-white">Learn by Attacking and Defending AI Systems</p>
            <p className="text-slate-400 text-sm">Theory isn't enough for security engineering. Execute real exploits against vulnerable AI systems, then craft patches and configure runtime protections.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {labs.map((lab, i) => (
              <div key={lab.id} className="bg-slate-800/50 rounded-2xl border border-slate-800 hover:border-purple-500/30 p-6 transition-all">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-purple-950/60 border border-purple-500/20">
                    <Terminal className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{lab.title}</h3>
                    <p className="text-xs text-slate-500">Lab {String(i + 1).padStart(2, '0')}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400">{lab.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/labs" className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold hover:border-purple-500/50 transition-all">
              <Beaker className="w-4 h-4 text-purple-400" />
              <span>Open Interactive Labs</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Certificate & Badge Section — matches MCP site */}
      <section id="certificate" className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">What You Get After Completion</h2>
            <p className="text-3xl font-extrabold text-white">Verifiable Certificate & Digital Badge</p>
            <p className="text-slate-400 text-sm">Complete all 31 modules to earn a printable certificate and downloadable digital badge you can share on LinkedIn.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Certificate Visual Preview — white card on dark bg */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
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
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-4">Your Name</h3>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto mb-6">
                    has successfully completed all 31 modules across 8 chapters of the Certified AI Security Professional (CAISP) course.
                  </p>
                  <div className="flex items-center justify-center gap-6 mb-6">
                    <div>
                      <p className="text-lg font-bold text-purple-600">31</p>
                      <p className="text-[10px] text-slate-500 uppercase">Modules</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div>
                      <p className="text-lg font-bold text-blue-600">40h</p>
                      <p className="text-[10px] text-slate-500 uppercase">Hours</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div>
                      <p className="text-lg font-bold text-green-600">8</p>
                      <p className="text-[10px] text-slate-500 uppercase">Chapters</p>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-4 flex justify-between text-left max-w-xs mx-auto">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Date</p>
                      <p className="text-xs font-semibold text-slate-700">Aug 2026</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase">Cert ID</p>
                      <p className="text-xs font-mono text-slate-700">CAISP-XXXXXX</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gradient-to-r from-blue-600 via-pink-500 to-purple-600"></div>
            </div>

            {/* Badge + Features */}
            <div className="space-y-6">
              {/* Badge Visual */}
              <div className="bg-slate-800/40 rounded-2xl border border-slate-700 p-8 text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="relative w-40 h-40 mb-4">
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <defs>
                        <linearGradient id="badgeBgHome" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7c3aed" />
                          <stop offset="100%" stopColor="#6d28d9" />
                        </linearGradient>
                        <linearGradient id="badgeRingHome" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#c4b5fd" />
                          <stop offset="100%" stopColor="#a78bfa" />
                        </linearGradient>
                      </defs>
                      <circle cx="100" cy="100" r="92" fill="url(#badgeBgHome)" stroke="url(#badgeRingHome)" strokeWidth="4" />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#ddd6fe" strokeWidth="1" strokeDasharray="3,3" />
                      <text x="100" y="70" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="14" fontWeight="bold" letterSpacing="2">CERTIFIED</text>
                      <text x="100" y="92" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="18" fontWeight="bold">AI SECURITY</text>
                      <text x="100" y="112" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="18" fontWeight="bold">PROFESSIONAL</text>
                      <line x1="60" y1="130" x2="140" y2="130" stroke="#ddd6fe" strokeWidth="1" />
                      <text x="100" y="148" textAnchor="middle" fill="#ddd6fe" fontFamily="Arial" fontSize="11">Your Name</text>
                      <text x="100" y="165" textAnchor="middle" fill="#c4b5fd" fontFamily="Arial" fontSize="9" letterSpacing="1">CAISP-XXXXXX</text>
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-white">CAISP Digital Badge</p>
                  <p className="text-xs text-slate-400">Self-hosted · Downloadable SVG</p>
                </div>
              </div>

              {/* Features */}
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
                  <li><span className="text-purple-400 font-semibold">1.</span> Complete all 31 course modules</li>
                  <li><span className="text-purple-400 font-semibold">2.</span> Your certificate is generated instantly</li>
                  <li><span className="text-purple-400 font-semibold">3.</span> Download your SVG badge with one click</li>
                  <li><span className="text-purple-400 font-semibold">4.</span> Share on LinkedIn, GitHub, or your resume</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link href="/certificate" className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 text-sm font-medium">
              <span>View Certificate & Badge Details</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Enrollment / Pricing Section */}
      <section className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Enrollment</h2>
            <p className="text-3xl font-extrabold text-white">Get Full Course Access</p>
            <p className="text-slate-400 text-sm">Instant access to all 31 modules across 8 chapters, hands-on labs, interview prep, and 12 months of unlimited access from your enrollment date.</p>
          </div>

          <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8">
            <div className="text-center mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-pink-950/60 border border-pink-500/30 text-pink-400 text-xs font-semibold uppercase tracking-wider">60% Off — Limited Time</span>
            </div>

            <h3 className="text-xl font-bold text-white text-center mb-1">CAISP Full Course Access</h3>
            <p className="text-sm text-slate-400 text-center mb-6">All 31 modules, hands-on labs, interview questions, plus 12 months of all future content updates from your subscription date.</p>

            <div className="flex items-baseline justify-center gap-2 mb-8">
              <span className="text-4xl font-extrabold text-white">₹3,999</span>
              <span className="text-xl text-slate-500 line-through">₹9,999</span>
              <span className="text-sm text-slate-400">/ 12 months from enrollment</span>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                'All 31 modules across 8 chapters',
                'Hands-on AI attack lab exercises',
                'Interview questions & mini quizzes for every module',
                'Aligned to all CAISP certification domains',
                '12 months of unlimited access from enrollment with all updates included',
                'Secure payment via Razorpay',
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{item}</span>
                </li>
              ))}
            </ul>

            {user?.hasPaid ? (
              <Link href="/chapter1" className="w-full block py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/25 text-center transition-all">
                Continue Course →
              </Link>
            ) : (
              <Link href="/signup" className="w-full block py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/25 text-center transition-all">
                Enroll Now • ₹3,999
              </Link>
            )}

            {!user?.hasPaid && (
              <p className="text-center text-xs text-slate-500 mt-4">
                Chapter 1 is free. <Link href="/chapter1" className="text-purple-400 hover:underline">Try it first →</Link>
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
