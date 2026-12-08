import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, identifier, mockMode } = body

    if (!razorpay_order_id || !razorpay_payment_id) {
      return NextResponse.json({ ok: false, error: 'Missing payment details' }, { status: 400 })
    }

    let isVerified = false

    if (mockMode && process.env.NODE_ENV !== 'production') {
      isVerified = true
    } else {
      const keySecret = process.env.RAZORPAY_KEY_SECRET
      if (!keySecret) {
        return NextResponse.json({ ok: false, error: 'Payment verification not configured' }, { status: 503 })
      }
      const expectedSignature = crypto
        .createHmac('sha256', keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex')

      isVerified = expectedSignature === razorpay_signature
    }

    if (!isVerified) {
      return NextResponse.json({ ok: false, error: 'Payment verification failed' }, { status: 400 })
    }

    if (identifier) {
      const normalizedId = normalizeIdentifier(identifier)
      const userRecord = await kv.get<UserData>(`sai:user:${normalizedId}`)
      if (userRecord) {
        await kv.set(`sai:user:${normalizedId}`, {
          ...userRecord,
          hasPaid: true,
          paymentId: razorpay_payment_id,
        })
      }
    }

    return NextResponse.json({
      ok: true,
      paymentId: razorpay_payment_id,
      message: 'Payment verified successfully. You now have full course access!',
    })
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'Server error during payment verification' }, { status: 500 })
  }
}
