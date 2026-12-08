'use client'

import { useAuth } from '@/lib/auth-context'
import { useState } from 'react'
import { Lock, CheckCircle, Loader2, ShieldCheck } from 'lucide-react'
import RazorpayCheckout from './RazorpayCheckout'

export default function Paywall() {
  const { user, setPaid } = useAuth()
  const [showCheckout, setShowCheckout] = useState(false)

  if (showCheckout) {
    return <RazorpayCheckout onSuccess={(paymentId) => setPaid(paymentId)} onCancel={() => setShowCheckout(false)} />
  }

  return (
    <div className="min-h-[400px] flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700 p-8 text-center">
          <div className="w-16 h-16 bg-purple-950/60 rounded-full flex items-center justify-center mx-auto mb-5">
            <Lock className="w-8 h-8 text-purple-400" />
          </div>

          <h2 className="text-2xl font-bold mb-2">Unlock Full Course</h2>
          <p className="text-slate-400 mb-6">
            Get 12 months of unlimited access to all 8 chapters, 31 modules, interactive labs, and certification prep.
          </p>

          <div className="mb-6">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-4xl font-bold">₹3,999</span>
              <span className="text-lg text-slate-400 line-through">₹9,999</span>
            </div>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-1">80% off — Launch offer</p>
          </div>

          <div className="text-left mb-6 space-y-2">
            {[
              'Full access to all 8 chapters & 31 modules',
              'Interactive AI attack & defense labs',
              'Interview-ready Q&A for every module',
              'Certified AI Security Professional certificate',
              'Digital badge upon completion',
              '12 months of unlimited access with all updates',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="text-sm text-slate-400">{item}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowCheckout(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg py-3 px-4 font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Enroll Now — ₹3,999
          </button>

          <p className="text-xs text-slate-400 mt-3">
            Secure payment via Razorpay. Instant access after payment.
          </p>
        </div>
      </div>
    </div>
  )
}
