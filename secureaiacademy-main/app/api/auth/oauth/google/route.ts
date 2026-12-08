import { NextRequest, NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { randomBytes } from 'crypto'

export const dynamic = 'force-dynamic'

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID

export async function GET(req: NextRequest) {
  if (!GOOGLE_CLIENT_ID) {
    return NextResponse.json({ ok: false, error: 'Google OAuth not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET env vars.' }, { status: 503 })
  }

  const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || req.nextUrl.host
  const proto = req.headers.get('x-forwarded-proto') || 'https'
  const origin = `${proto}://${host}`
  const redirectUri = `${origin}/api/auth/oauth/google/callback`

  // Generate and store state for CSRF protection
  const state = randomBytes(16).toString('hex')
  await kv.set(`sai:oauth:state:${state}`, { provider: 'google', createdAt: Date.now() }, { ex: 600 })

  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  })

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}
