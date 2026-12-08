import { NextRequest, NextResponse } from 'next/server'
import { SignJWT } from 'jose'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export const dynamic = 'force-dynamic'

const JWT_SECRET = process.env.JWT_SECRET || 'secureai-dev-secret-change-in-production'
const MICROSOFT_CLIENT_ID = process.env.MICROSOFT_CLIENT_ID
const MICROSOFT_CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')
  const origin = process.env.OAUTH_REDIRECT_BASE_URL || req.nextUrl.origin

  if (error) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error)}`)
  }

  if (!code || !state) {
    return NextResponse.redirect(`${origin}/login?error=missing_params`)
  }

  const stateRecord = await kv.get(`sai:oauth:state:${state}`)
  if (!stateRecord) {
    return NextResponse.redirect(`${origin}/login?error=invalid_state`)
  }
  await kv.del(`sai:oauth:state:${state}`)

  if (!MICROSOFT_CLIENT_ID || !MICROSOFT_CLIENT_SECRET) {
    return NextResponse.redirect(`${origin}/login?error=microsoft_not_configured`)
  }

  const redirectUri = `${origin}/api/auth/oauth/microsoft/callback`

  const tokenRes = await fetch('https://login.microsoftonline.com/common/oauth2/v2.0/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: MICROSOFT_CLIENT_ID,
      client_secret: MICROSOFT_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
      scope: 'openid email profile',
    }),
  })

  if (!tokenRes.ok) {
    const errBody = await tokenRes.text()
    console.error('Microsoft token exchange failed:', tokenRes.status, errBody)
    return NextResponse.redirect(`${origin}/login?error=token_exchange_failed`)
  }

  const tokens = await tokenRes.json()

  let msEmail: string | undefined
  let msFirstName: string | undefined
  let msLastName: string | undefined

  if (tokens.id_token) {
    const parts = tokens.id_token.split('.')
    if (parts.length === 3) {
      try {
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString())
        msEmail = (payload.email || payload.preferred_username || payload.upn)?.toLowerCase().trim()
        msFirstName = payload.given_name
        msLastName = payload.family_name
      } catch {}
    }
  }

  if (!msEmail && tokens.access_token) {
    const userInfoRes = await fetch('https://graph.microsoft.com/v1.0/me', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    })
    if (userInfoRes.ok) {
      const userInfo = await userInfoRes.json()
      msEmail = (userInfo.mail || userInfo.userPrincipalName)?.toLowerCase().trim()
      msFirstName = userInfo.givenName
      msLastName = userInfo.surname
    }
  }

  if (!msEmail) {
    return NextResponse.redirect(`${origin}/signup?error=no_email_from_provider`)
  }

  const identifier = normalizeIdentifier(msEmail)

  let userRecord = await kv.get<UserData>(`sai:user:${identifier}`)

  if (!userRecord) {
    userRecord = {
      identifier,
      email: msEmail,
      firstName: msFirstName || '',
      lastName: msLastName || '',
      hasPaid: false,
      provider: 'microsoft',
      role: 'student',
      termsAccepted: true,
      marketingOptIn: false,
      createdAt: new Date().toISOString(),
    }
    await kv.set(`sai:user:${identifier}`, userRecord)
  } else if (!userRecord.firstName && msFirstName) {
    await kv.set(`sai:user:${identifier}`, {
      ...userRecord,
      firstName: msFirstName,
      lastName: msLastName || userRecord.lastName,
    })
  }

  const token = await new SignJWT({ identifier })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(new TextEncoder().encode(JWT_SECRET))

  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=${origin}/?signed_in=microsoft"></head><body><script>window.location.href='${origin}/?signed_in=microsoft';</script><p>Redirecting...</p></body></html>`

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
