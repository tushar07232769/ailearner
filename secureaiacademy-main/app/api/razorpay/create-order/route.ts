import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const userIdentifier = body.identifier || body.email || 'guest@secureai.academy'

    const amount = parseInt(process.env.COURSE_PRICE || '399900')
    const currency = 'INR'

    const receipt = `sai_course_${Date.now()}_${userIdentifier.split('@')[0].slice(0, 10)}`

    const hasRealKeys = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET

    if (!hasRealKeys) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { ok: false, error: 'Payment gateway not configured. Please contact support.' },
          { status: 503 }
        )
      }
      const mockOrderId = `order_dev_${crypto.randomBytes(12).toString('hex')}`
      return NextResponse.json({
        ok: true,
        orderId: mockOrderId,
        amount,
        currency,
        receipt,
        keyId: 'rzp_test_mock_key',
        mockMode: true,
      })
    }

    const Razorpay = (await import('razorpay')).default
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    })

    const options = {
      amount,
      currency,
      receipt,
      notes: {
        email: userIdentifier,
        product: 'Secure AI Academy - Full Access',
      },
    }

    try {
      const order = await razorpay.orders.create(options)
      return NextResponse.json({
        ok: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        keyId: process.env.RAZORPAY_KEY_ID,
        mockMode: false,
      })
    } catch (rzpError: any) {
      console.error('Razorpay order creation failed:', rzpError)
      return NextResponse.json(
        { ok: false, error: 'Failed to create payment order. Please try again.' },
        { status: 500 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: 'Failed to create order. Please try again.' },
      { status: 500 }
    )
  }
}
