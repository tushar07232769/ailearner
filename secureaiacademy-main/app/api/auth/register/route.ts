import { NextRequest, NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { hashPassword, createToken } from '@/lib/auth'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, isEmail, type UserData } from '@/lib/identifier'

export async function POST(req: NextRequest) {
  try {
    const {
      identifier,
      password,
      firstName,
      lastName,
      role,
      termsAccepted,
      marketingOptIn,
    } = await req.json()

    if (!identifier || !password) {
      return NextResponse.json({ ok: false, error: 'Email/Mobile and password are required' }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ ok: false, error: 'Password must be at least 8 characters long' }, { status: 400 })
    }

    if (!firstName || !lastName) {
      return NextResponse.json({ ok: false, error: 'First name and last name are required' }, { status: 400 })
    }

    if (!termsAccepted) {
      return NextResponse.json({ ok: false, error: 'You must accept the Terms & Conditions to continue' }, { status: 400 })
    }

    const normalizedId = normalizeIdentifier(identifier)

    if (normalizedId.length < 4) {
      return NextResponse.json({ ok: false, error: 'Please enter a valid email or mobile number' }, { status: 400 })
    }

    const existingUser = await kv.get(`sai:user:${normalizedId}`)
    if (existingUser) {
      return NextResponse.json({ ok: false, error: 'An account with this email/mobile already exists. Please sign in or reset your password.' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const createdAt = new Date().toISOString()

    const userRecord: UserData = {
      identifier: normalizedId,
      email: isEmail(normalizedId) ? normalizedId : undefined,
      mobile: isEmail(normalizedId) ? undefined : normalizedId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      passwordHash,
      role: role === 'working_professional' ? 'working_professional' : 'student',
      termsAccepted: true,
      marketingOptIn: !!marketingOptIn,
      hasPaid: false,
      provider: 'password',
      createdAt,
    }
    await kv.set(`sai:user:${normalizedId}`, userRecord)

    const token = await createToken({ identifier: normalizedId })

    const response = NextResponse.json({
      ok: true,
      identifier: normalizedId,
      firstName: userRecord.firstName,
      lastName: userRecord.lastName,
      role: userRecord.role,
      hasPaid: false,
    })
    response.cookies.set('sai_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    })

    return response
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({ ok: false, error: 'Server error during registration' }, { status: 500 })
  }
}
