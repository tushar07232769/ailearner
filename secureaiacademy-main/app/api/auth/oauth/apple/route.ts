import { NextRequest, NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { randomBytes } from 'crypto'

export const dynamic = 'force-dynamic'

const APPLE_CLIENT_ID = process.env.APPLE_CLIENT_ID

export async function GET(req: NextRequest) {
  if (!APPLE_CLIENT_ID) {
    return NextResponse.json({ ok: false, error: 'Apple OAuth not configured. Set APPLE_CLIENT_ID, APPLE_TEAM_ID, APPLE_KEY_ID, and APPLE_PRIVATE_KEY env vars.' }, { status: 503 })
  }

  const origin = process.env.OAUTH_REDIRECT_BASE_URL || req.nextUrl.origin
  const redirectUri = `${origin}/api/auth/oauth/apple/callback`

  const state = randomBytes(16).toString('hex')
  await kv.set(`sai:oauth:state:${state}`, { provider: 'apple', createdAt: Date.now() }, { ex: 600 })

  const params = new URLSearchParams({
    client_id: APPLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'name email',
    state,
    response_mode: 'form_post',
  })

  return NextResponse.redirect(`https://appleid.apple.com/auth/authorize?${params.toString()}`)
}
