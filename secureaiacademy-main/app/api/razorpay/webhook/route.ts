import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text()
    const signature = req.headers.get('x-razorpay-signature') || ''

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET
    if (!webhookSecret) {
      return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 })
    }

    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex')

    if (signature !== expectedSignature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    const event = JSON.parse(rawBody)

    if (event.event === 'payment.captured' || event.event === 'payment.authorized') {
      const payment = event.payload?.payment?.entity
      if (payment) {
        const userIdentifier = payment.email || payment.notes?.identifier || payment.notes?.email
        if (userIdentifier) {
          const normalizedId = normalizeIdentifier(userIdentifier)
          const userRecord = await kv.get<UserData>(`sai:user:${normalizedId}`)
          if (userRecord) {
            await kv.set(`sai:user:${normalizedId}`, {
              ...userRecord,
              hasPaid: true,
              paymentId: payment.id,
            })
          }
        }
      }
    }

    if (event.event === 'refund.created') {
      const payment = event.payload?.payment?.entity
      if (payment) {
        const userIdentifier = payment.email || payment.notes?.identifier || payment.notes?.email
        if (userIdentifier) {
          const normalizedId = normalizeIdentifier(userIdentifier)
          const userRecord = await kv.get<UserData>(`sai:user:${normalizedId}`)
          if (userRecord) {
            await kv.set(`sai:user:${normalizedId}`, {
              ...userRecord,
              hasPaid: false,
              paymentId: payment.id,
            })
          }
        }
      }
    }

    return NextResponse.json({ status: 'ok' })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ status: 'ok', error: 'Processing error' }, { status: 200 })
  }
}
