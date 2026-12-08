import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    nodeEnv: process.env.NODE_ENV,
    envVars: {
      RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID ? `✅ SET (${process.env.RAZORPAY_KEY_ID.slice(0, 12)}...)` : '❌ NOT SET',
      RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET ? '✅ SET' : '❌ NOT SET',
      NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? `✅ SET (${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID.slice(0, 12)}...)` : '❌ NOT SET',
      RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET ? '✅ SET' : '❌ NOT SET',
    },
    razorpayConfigured: !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
    browserKeyConfigured: !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  })
}
