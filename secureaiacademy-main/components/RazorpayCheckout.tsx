'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Loader2, XCircle, ShieldCheck } from 'lucide-react'

interface Props {
  onSuccess: (paymentId: string) => void
  onCancel: () => void
}

export default function RazorpayCheckout({ onSuccess, onCancel }: Props) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')

  const handlePayment = async () => {
    setLoading(true)
    setError('')

    try {
      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: user?.identifier || user?.email }),
      })
      const order = await orderRes.json()

      if (!order.ok) {
        setError(order.error || 'Failed to create order')
        setLoading(false)
        return
      }

      if (order.mockMode) {
        setVerifying(true)
        await new Promise(r => setTimeout(r, 1500))
        await verifyPayment(order.orderId, 'pay_dev_success_12345', '', true)
        return
      }

      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.async = true
      script.onload = () => {
        const rzp = (window as any).Razorpay({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: 'Secure AI Academy',
          description: 'Full Course Access — 12 Months',
          order_id: order.orderId,
          prefill: { email: user?.email || user?.identifier },
          theme: { color: '#7c3aed' },
          handler: async (response: any) => {
            await verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature,
              false
            )
          },
          modal: { ondismiss: () => { setLoading(false) } },
        })
        rzp.open()
      }
      script.onerror = () => {
        setError('Failed to load payment gateway. Please refresh and try again.')
        setLoading(false)
      }
      document.body.appendChild(script)
    } catch (e) {
      setError('Network error. Please try again.')
      setLoading(false)
    }
  }

  const verifyPayment = async (orderId: string, paymentId: string, signature: string, isMock: boolean) => {
    setVerifying(true)
    try {
      const res = await fetch('/api/razorpay/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature,
          identifier: user?.identifier || user?.email,
          mockMode: isMock,
        }),
      })
      const data = await res.json()
      if (data.ok) {
        onSuccess(data.paymentId)
      } else {
        setError(data.error || 'Payment verification failed')
        setLoading(false)
      }
    } catch {
      setError('Verification error. Please contact support.')
      setLoading(false)
    }
    setVerifying(false)
  }

  return (
    <div className="min-h-[400px] flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 text-center">
          {verifying ? (
            <>
              <Loader2 className="w-12 h-12 text-brand-600 animate-spin mx-auto mb-4" />
              <h2 className="text-xl font-bold mb-2">Verifying Payment...</h2>
              <p className="text-muted-foreground text-sm">Please wait while we confirm your payment.</p>
            </>
          ) : error ? (
            <>
              <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold mb-2">Payment Failed</h2>
              <p className="text-muted-foreground text-sm mb-4">{error}</p>
              <button onClick={() => { setError(''); handlePayment() }}
                className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-lg py-2.5 px-4 font-medium transition-colors">
                Try Again
              </button>
              <button onClick={onCancel}
                className="w-full mt-2 text-muted-foreground hover:text-foreground text-sm py-2">
                Cancel
              </button>
            </>
          ) : (
            <>
              <ShieldCheck className="w-12 h-12 text-brand-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold mb-2">Complete Your Purchase</h2>
              <p className="text-muted-foreground text-sm mb-6">
                You&apos;re one step away from full course access.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Secure AI Academy</span>
                  <span className="text-sm font-medium">₹3,999</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Discount (80%)</span>
                  <span className="text-sm font-medium text-emerald-600">-₹4,000</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="font-bold">₹3,999</span>
                </div>
              </div>
              <button onClick={handlePayment} disabled={loading}
                className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-lg py-3 px-4 font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Pay ₹3,999 with Razorpay'}
              </button>
              <button onClick={onCancel}
                className="w-full mt-2 text-muted-foreground hover:text-foreground text-sm py-2">
                Cancel
              </button>
              <p className="text-xs text-muted-foreground mt-3">
                Secure payment powered by Razorpay. 100+ payment methods supported.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
