import { NextRequest, NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { verifyPassword, createToken } from '@/lib/auth'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export async function POST(req: NextRequest) {
  try {
    const { identifier, password } = await req.json()

    if (!identifier || !password) {
      return NextResponse.json({ ok: false, error: 'Email/Mobile and password are required' }, { status: 400 })
    }

    const normalizedId = normalizeIdentifier(identifier)

    const userRecord = await kv.get<UserData>(`sai:user:${normalizedId}`)
    if (!userRecord) {
      return NextResponse.json({ ok: false, error: 'No account found with this email/mobile. Please sign up first.' }, { status: 401 })
    }

    if (!userRecord.passwordHash) {
      return NextResponse.json({ ok: false, error: 'This account uses social sign-in. Please sign in with Google, Microsoft, or Apple.' }, { status: 401 })
    }

    const isValid = await verifyPassword(password, userRecord.passwordHash)
    if (!isValid) {
      return NextResponse.json({ ok: false, error: 'Incorrect password. Try again or reset your password.' }, { status: 401 })
    }

    const token = await createToken({ identifier: normalizedId })

    const response = NextResponse.json({
      ok: true,
      identifier: userRecord.identifier,
      firstName: userRecord.firstName,
      lastName: userRecord.lastName,
      role: userRecord.role,
      email: userRecord.email,
      mobile: userRecord.mobile,
      hasPaid: userRecord.hasPaid,
      paymentId: userRecord.paymentId,
    })
    response.cookies.set('sai_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ ok: false, error: 'Server error during login' }, { status: 500 })
  }
}
