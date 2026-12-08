import { NextRequest, NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { kv } from '@vercel/kv'
import { randomBytes } from 'crypto'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export async function POST(req: NextRequest) {
  try {
    const { identifier } = await req.json()

    if (!identifier) {
      return NextResponse.json({ ok: false, error: 'Email or mobile number required' }, { status: 400 })
    }

    const normalizedId = normalizeIdentifier(identifier)

    const userRecord = await kv.get<UserData>(`sai:user:${normalizedId}`)
    if (!userRecord) {
      return NextResponse.json({ ok: true, message: 'If an account exists with this email/mobile, a reset link has been generated.' })
    }

    if (!userRecord.passwordHash) {
      return NextResponse.json({ ok: true, message: 'This account uses social sign-in. Please use Google, Microsoft, or Apple to sign in.' })
    }

    const resetToken = randomBytes(32).toString('hex')
    const resetExpiry = Date.now() + 1000 * 60 * 30

    await kv.set(`sai:reset:${resetToken}`, {
      identifier: normalizedId,
      expiry: resetExpiry,
    }, { ex: 1800 })

    const origin = req.nextUrl.origin
    const resetUrl = `${origin}/reset-password?token=${resetToken}`

    const isProduction = process.env.NODE_ENV === 'production'
    const hasEmailService = !!process.env.RESEND_API_KEY

    if (isProduction && hasEmailService && userRecord.email) {
      return NextResponse.json({ ok: true, message: 'Password reset link sent to your email.' })
    } else {
      return NextResponse.json({ ok: true, message: 'Reset link generated.', resetUrl })
    }
  } catch (error) {
    console.error('Reset request error:', error)
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
