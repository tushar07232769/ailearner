import { NextRequest, NextResponse } from 'next/server'
import { SignJWT } from 'jose'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export const dynamic = 'force-dynamic'

const JWT_SECRET = process.env.JWT_SECRET || 'secureai-dev-secret-change-in-production'
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || req.nextUrl.host
  const proto = req.headers.get('x-forwarded-proto') || 'https'
  const origin = `${proto}://${host}`

  if (error) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error)}`)
  }

  if (!code || !state) {
    return NextResponse.redirect(`${origin}/login?error=missing_params`)
  }

  // Verify state from KV
  const stateRecord = await kv.get(`sai:oauth:state:${state}`)
  if (!stateRecord) {
    return NextResponse.redirect(`${origin}/login?error=invalid_state`)
  }
  await kv.del(`sai:oauth:state:${state}`)

  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
    return NextResponse.redirect(`${origin}/login?error=google_not_configured`)
  }

  const redirectUri = `${origin}/api/auth/oauth/google/callback`

  // Exchange code for tokens
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  })

  if (!tokenRes.ok) {
    const errBody = await tokenRes.text()
    console.error('Google token exchange failed:', tokenRes.status, errBody)
    return NextResponse.redirect(`${origin}/login?error=token_exchange_failed`)
  }

  const tokens = await tokenRes.json()

  // Decode the Google ID token
  let googleEmail: string | undefined
  let googleFirstName: string | undefined
  let googleLastName: string | undefined

  if (tokens.id_token) {
    const parts = tokens.id_token.split('.')
    if (parts.length === 3) {
      try {
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString())
        googleEmail = payload.email?.toLowerCase().trim()
        googleFirstName = payload.given_name
        googleLastName = payload.family_name
      } catch {}
    }
  }

  if (!googleEmail) {
    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    })
    if (userInfoRes.ok) {
      const userInfo = await userInfoRes.json()
      googleEmail = userInfo.email?.toLowerCase().trim()
      googleFirstName = userInfo.given_name
      googleLastName = userInfo.family_name
    }
  }

  if (!googleEmail) {
    return NextResponse.redirect(`${origin}/signup?error=no_email_from_provider`)
  }

  const identifier = normalizeIdentifier(googleEmail)

  let userRecord = await kv.get<UserData>(`sai:user:${identifier}`)

  if (!userRecord) {
    userRecord = {
      identifier,
      email: googleEmail,
      firstName: googleFirstName || '',
      lastName: googleLastName || '',
      hasPaid: false,
      provider: 'google',
      role: 'student',
      termsAccepted: true,
      marketingOptIn: false,
      createdAt: new Date().toISOString(),
    }
    await kv.set(`sai:user:${identifier}`, userRecord)
  } else if (!userRecord.firstName && googleFirstName) {
    await kv.set(`sai:user:${identifier}`, {
      ...userRecord,
      firstName: googleFirstName,
      lastName: googleLastName || userRecord.lastName,
    })
  }

  // Create our JWT
  const token = await new SignJWT({ identifier })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(new TextEncoder().encode(JWT_SECRET))

  // Use HTML response to set cookie + redirect — more reliable than NextResponse.redirect()
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=${origin}/?signed_in=google"></head><body><script>window.location.href='${origin}/?signed_in=google';</script><p>Redirecting...</p></body></html>`

  const response = new NextResponse(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
  })

  response.cookies.set('sai_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60,
    path: '/',
  })

  return response
}
