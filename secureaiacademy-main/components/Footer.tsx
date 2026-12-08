import Link from 'next/link'
import { Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-blue-600 to-teal-400 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <div>
                <span className="font-extrabold text-white">Secure AI </span>
                <span className="font-extrabold text-purple-400">Academy</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              The definitive professional certification platform for AI security. From fundamentals to advanced attack chains, threat modeling, defense, DevSecOps, and governance.
            </p>
          </div>

          {/* Course Links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Course</h4>
            <ul className="space-y-3">
              <li><Link href="/#curriculum" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Full Curriculum</Link></li>
              <li><Link href="/labs" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Interactive Labs</Link></li>
              <li><Link href="/certificate" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Certificate & Badge</Link></li>
              <li><Link href="/glossary" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Glossary</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="/security-disclosure" className="text-slate-400 hover:text-purple-400 text-sm transition-colors">Security Disclosure</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm">
            © 2026 Secure AI Academy. All rights reserved. Certified AI Security Professional (CAISP) Training.
          </p>
        </div>
      </div>
    </footer>
  )
}
