import { NextRequest, NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'

import { hashPassword, createToken } from '@/lib/auth'
import { kv } from '@vercel/kv'
import { type UserData } from '@/lib/identifier'

export async function POST(req: NextRequest) {
  try {
    const { token, newPassword } = await req.json()

    if (!token || !newPassword) {
      return NextResponse.json({ ok: false, error: 'Reset token and new password required' }, { status: 400 })
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ ok: false, error: 'Password must be at least 8 characters' }, { status: 400 })
    }

    const resetRecord = await kv.get<{ identifier: string; expiry: number }>(`sai:reset:${token}`)
    if (!resetRecord) {
      return NextResponse.json({ ok: false, error: 'Invalid or expired reset token. Please request a new one.' }, { status: 401 })
    }

    if (Date.now() > resetRecord.expiry) {
      await kv.del(`sai:reset:${token}`)
      return NextResponse.json({ ok: false, error: 'Reset token has expired. Please request a new one.' }, { status: 401 })
    }

    const identifier = resetRecord.identifier

    const userRecord = await kv.get<UserData>(`sai:user:${identifier}`)
    if (!userRecord) {
      return NextResponse.json({ ok: false, error: 'Account no longer exists' }, { status: 404 })
    }

    const newPasswordHash = await hashPassword(newPassword)
    await kv.set(`sai:user:${identifier}`, {
      ...userRecord,
      passwordHash: newPasswordHash,
    })

    await kv.del(`sai:reset:${token}`)

    const authToken = await createToken({ identifier })

    const response = NextResponse.json({
      ok: true,
      identifier,
      firstName: userRecord.firstName,
      lastName: userRecord.lastName,
      role: userRecord.role,
      hasPaid: userRecord.hasPaid,
      message: 'Password reset successful. You are now logged in.',
    })
    response.cookies.set('sai_token', authToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    })

    return response
  } catch (error) {
    console.error('Reset confirm error:', error)
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
