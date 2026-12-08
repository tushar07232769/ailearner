import { NextRequest, NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { verifyToken } from '@/lib/auth'
import { kv } from '@vercel/kv'
import { type UserData } from '@/lib/identifier'

export async function POST(req: NextRequest) {
  try {
    const cookieHeader = req.headers.get('cookie') || ''
    const cookies = Object.fromEntries(
      cookieHeader.split('; ').map(c => {
        const [key, ...val] = c.split('=')
        return [key, val.join('=')]
      })
    )

    const token = cookies['sai_token']
    if (!token) {
      return NextResponse.json({ ok: false, error: 'Not authenticated' }, { status: 401 })
    }

    const payload = await verifyToken(token)
    const identifier = payload?.identifier || payload?.email
    if (!identifier) {
      return NextResponse.json({ ok: false, error: 'Invalid session' }, { status: 401 })
    }

    const { paymentId } = await req.json()

    const userRecord = await kv.get<UserData>(`sai:user:${identifier}`)
    if (!userRecord) {
      return NextResponse.json({ ok: false, error: 'User not found' }, { status: 404 })
    }

    await kv.set(`sai:user:${identifier}`, {
      ...userRecord,
      hasPaid: true,
      paymentId: paymentId || userRecord.paymentId,
    })

    return NextResponse.json({ ok: true, message: 'Payment status updated' })
  } catch (error) {
    console.error('Payment update error:', error)
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
