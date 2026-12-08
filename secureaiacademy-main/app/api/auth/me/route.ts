import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { verifyToken } from '@/lib/auth'
import { kv } from '@vercel/kv'
import { type UserData } from '@/lib/identifier'

export async function GET(req: Request) {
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
      return NextResponse.json({ ok: false }, { status: 401 })
    }

    const payload = await verifyToken(token)
    const identifier = payload?.identifier || payload?.email
    if (!identifier) {
      return NextResponse.json({ ok: false }, { status: 401 })
    }

    const userRecord = await kv.get<UserData>(`sai:user:${identifier}`)
    if (!userRecord) {
      return NextResponse.json({ ok: false }, { status: 401 })
    }

    return NextResponse.json({
      ok: true,
      identifier: userRecord.identifier,
      firstName: userRecord.firstName,
      lastName: userRecord.lastName,
      email: userRecord.email,
      mobile: userRecord.mobile,
      role: userRecord.role,
      hasPaid: userRecord.hasPaid,
      paymentId: userRecord.paymentId,
      provider: userRecord.provider,
      marketingOptIn: userRecord.marketingOptIn,
    })
  } catch (error) {
    console.error('Session check error:', error)
    return NextResponse.json({ ok: false }, { status: 401 })
  }
}
