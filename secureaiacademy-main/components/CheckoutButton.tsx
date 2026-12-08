'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { CreditCard, Loader2, CheckCircle2, XCircle } from 'lucide-react'

interface CheckoutButtonProps {
  courseId: string
  courseTitle: string
  amountINR: number
  className?: string
}

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function CheckoutButton({ courseId, courseTitle, amountINR, className }: CheckoutButtonProps) {
  const router = useRouter()
  const { user, setPaid } = useAuth()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const handlePayment = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, amountINR, courseTitle }),
      })

      const orderData = await response.json()

      if (!response.ok || !orderData) {
        setError(orderData.error || 'Failed to create order. Please try again.')
        setLoading(false)
        return
      }

      if (!orderData.id) {
        setError('Invalid order response. Please try again.')
        setLoading(false)
        return
      }

      if (orderData.mockMode) {
        setProcessing(true)
        await new Promise(r => setTimeout(r, 1500))
        setPaid(`pay_dev_${Date.now()}`)
        setSuccess(true)
        setLoading(false)
        setProcessing(false)
        setTimeout(() => router.push('/chapter1'), 1500)
        return
      }

      const loadScript = () => new Promise<void>((resolve, reject) => {
        if (window.Razorpay) { resolve(); return }
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Failed to load payment gateway'))
        document.body.appendChild(script)
      })

      await loadScript()

      const razorpayKey = orderData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID

      if (!razorpayKey || razorpayKey === 'rzp_test_mock_key') {
        setError('Payment gateway not configured. Please contact support.')
        setLoading(false)
        return
      }

      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Secure AI Academy',
        description: `Enrollment: ${courseTitle}`,
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                email: user?.email,
                mockMode: false,
              }),
            })
            const verifyData = await verifyRes.json()

            if (verifyData.ok) {
              setPaid(response.razorpay_payment_id)
              setSuccess(true)
              setTimeout(() => router.push('/chapter1'), 1500)
            } else {
              setError(verifyData.error || 'Payment verification failed.')
              setLoading(false)
              setProcessing(false)
            }
          } catch (verifyError) {
            setError('Payment verification failed. Please contact support.')
            setLoading(false)
            setProcessing(false)
          }
        },
        prefill: {
          name: user?.email?.split('@')[0] || 'Student',
          email: user?.email || '',
        },
        theme: { color: '#7c3aed' },
        modal: {
          ondismiss: function() { setLoading(false); setProcessing(false) }
        }
      }

      if (typeof window !== 'undefined' && window.Razorpay) {
        const razorpayInstance = new window.Razorpay(options)
        razorpayInstance.open()
      } else {
        setError('Failed to load payment gateway. Please refresh and try again.')
        setLoading(false)
      }
    } catch (err: any) {
      console.error('Checkout error:', err)
      setError(err.message || 'Payment failed. Please try again.')
      setLoading(false)
    } finally {
      setProcessing(false)
    }
  }

  if (processing) {
    return (
      <div className="flex items-center justify-center space-x-3 px-4 py-3 bg-brand-950/40 rounded-lg border border-brand-500/30">
        <Loader2 className="w-5 h-5 text-brand-400 animate-spin" />
        <span className="text-brand-300 font-medium text-sm">Processing payment...</span>
      </div>
    )
  }

  if (success) {
    return (
      <div className="flex items-center justify-center space-x-2 text-emerald-400 font-semibold px-4 py-2 bg-emerald-950/40 rounded-lg border border-emerald-500/30">
        <CheckCircle2 className="w-5 h-5" />
        <span>Enrolled Successfully! Redirecting...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-center space-x-2 text-red-400 font-medium px-4 py-2 bg-red-950/40 rounded-lg border border-red-500/30 text-sm">
          <XCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
        <button onClick={() => { setError(''); handlePayment(); }}
          className="w-full py-3 px-6 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 transition-all">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className={className || 'w-full py-3 px-6 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-600/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-50'}
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Processing Order...</span>
        </>
      ) : !user ? (
        <>
          <CreditCard className="w-5 h-5" />
          <span>Enroll Now • ₹{amountINR.toLocaleString('en-IN')}</span>
        </>
      ) : (
        <>
          <CreditCard className="w-5 h-5" />
          <span>Enroll with Razorpay • ₹{amountINR.toLocaleString('en-IN')}</span>
        </>
      )}
    </button>
  )
}
