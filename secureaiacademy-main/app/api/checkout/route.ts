import { NextRequest, NextResponse } from 'next/server'
import { getRazorpayInstance } from '@/lib/razorpay'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { courseId, amountINR, courseTitle } = body

    if (!amountINR) {
      return NextResponse.json({ error: 'Amount is required' }, { status: 400 })
    }

    const amountInPaise = Math.round(amountINR * 100)

    const hasRealKeys = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET

    if (!hasRealKeys) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { error: 'Payment gateway not configured. Please contact support.' },
          { status: 503 }
        )
      }
      return NextResponse.json(
        {
          id: `order_dev_${Math.random().toString(36).substring(2, 10)}`,
          entity: 'order',
          amount: amountInPaise,
          amount_paid: 0,
          amount_due: amountInPaise,
          currency: 'INR',
          receipt: `receipt_sai_${Date.now()}`,
          status: 'created',
          attempts: 0,
          created_at: Math.floor(Date.now() / 1000),
          mockMode: true,
          keyId: 'rzp_test_mock_key',
        },
        { status: 200 }
      )
    }

    const razorpay = getRazorpayInstance()

    const options = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `receipt_sai_${Date.now()}`,
      notes: {
        courseId: courseId || 'secureai-01',
        courseTitle: courseTitle || 'Secure AI Academy Certification',
      },
    }

    try {
      const order = await razorpay.orders.create(options)
      return NextResponse.json({
        ...order,
        mockMode: false,
        keyId: process.env.RAZORPAY_KEY_ID,
      }, { status: 200 })
    } catch (rzpError: any) {
      console.error('Razorpay order creation failed:', rzpError)
      return NextResponse.json(
        { error: 'Failed to create payment order. Please try again.' },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Checkout API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
