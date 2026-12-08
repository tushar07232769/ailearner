import { NextRequest, NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { randomBytes } from 'crypto'

export const dynamic = 'force-dynamic'

const MICROSOFT_CLIENT_ID = process.env.MICROSOFT_CLIENT_ID

export async function GET(req: NextRequest) {
  if (!MICROSOFT_CLIENT_ID) {
    return NextResponse.json({ ok: false, error: 'Microsoft OAuth not configured. Set MICROSOFT_CLIENT_ID and MICROSOFT_CLIENT_SECRET env vars.' }, { status: 503 })
  }

  const origin = process.env.OAUTH_REDIRECT_BASE_URL || req.nextUrl.origin
  const redirectUri = `${origin}/api/auth/oauth/microsoft/callback`

  const state = randomBytes(16).toString('hex')
  await kv.set(`sai:oauth:state:${state}`, { provider: 'microsoft', createdAt: Date.now() }, { ex: 600 })

  const params = new URLSearchParams({
    client_id: MICROSOFT_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
  })

  return NextResponse.redirect(`https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${params.toString()}`)
}
