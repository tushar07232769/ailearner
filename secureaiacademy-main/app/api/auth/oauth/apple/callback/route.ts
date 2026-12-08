import { NextRequest, NextResponse } from 'next/server'
import { SignJWT } from 'jose'
import { kv } from '@vercel/kv'
import { normalizeIdentifier, type UserData } from '@/lib/identifier'

export const dynamic = 'force-dynamic'

const JWT_SECRET = process.env.JWT_SECRET || 'secureai-dev-secret-change-in-production'
const APPLE_CLIENT_ID = process.env.APPLE_CLIENT_ID
const APPLE_TEAM_ID = process.env.APPLE_TEAM_ID
const APPLE_KEY_ID = process.env.APPLE_KEY_ID
const APPLE_PRIVATE_KEY = process.env.APPLE_PRIVATE_KEY

export async function POST(req: NextRequest) {
  return handleAppleCallback(req)
}

export async function GET(req: NextRequest) {
  return handleAppleCallback(req)
}

async function handleAppleCallback(req: NextRequest) {
  const origin = process.env.OAUTH_REDIRECT_BASE_URL || req.nextUrl.origin
  let code: string | null = null
  let state: string | null = null
  let appleError: string | null = null

  const contentType = req.headers.get('content-type') || ''
  if (contentType.includes('application/x-www-form-urlencoded')) {
    const formData = await req.formData()
    code = formData.get('code') as string
    state = formData.get('state') as string
    appleError = formData.get('error') as string
  } else {
    code = req.nextUrl.searchParams.get('code')
    state = req.nextUrl.searchParams.get('state')
    appleError = req.nextUrl.searchParams.get('error')
  }

  if (appleError) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(appleError)}`)
  }

  if (!code || !state) {
    return NextResponse.redirect(`${origin}/login?error=missing_params`)
  }

  const stateRecord = await kv.get(`sai:oauth:state:${state}`)
  if (!stateRecord) {
    return NextResponse.redirect(`${origin}/login?error=invalid_state`)
  }
  await kv.del(`sai:oauth:state:${state}`)

  if (!APPLE_CLIENT_ID || !APPLE_TEAM_ID || !APPLE_KEY_ID || !APPLE_PRIVATE_KEY) {
    return NextResponse.redirect(`${origin}/login?error=apple_not_configured`)
  }

  const clientSecret = await new SignJWT({})
    .setProtectedHeader({ alg: 'ES256', kid: APPLE_KEY_ID })
    .setIssuer(APPLE_TEAM_ID)
    .setSubject(APPLE_CLIENT_ID)
    .setAudience('https://appleid.apple.com')
    .setIssuedAt()
    .setExpirationTime('5m')
    .sign(new TextEncoder().encode(APPLE_PRIVATE_KEY.replace(/\\n/g, '\n')))

  const redirectUri = `${origin}/api/auth/oauth/apple/callback`

  const tokenRes = await fetch('https://appleid.apple.com/auth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: APPLE_CLIENT_ID,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  })

  if (!tokenRes.ok) {
    const errBody = await tokenRes.text()
    console.error('Apple token exchange failed:', tokenRes.status, errBody)
    return NextResponse.redirect(`${origin}/login?error=token_exchange_failed`)
  }

  const tokens = await tokenRes.json()

  let appleEmail: string | undefined
  let appleFirstName: string | undefined
  let appleLastName: string | undefined

  if (tokens.id_token) {
    const parts = tokens.id_token.split('.')
    if (parts.length === 3) {
      try {
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString())
        appleEmail = payload.email?.toLowerCase().trim()
        if (payload.name) {
          appleFirstName = payload.name.firstName
          appleLastName = payload.name.lastName
        }
      } catch {}
    }
  }

  if (!appleEmail) {
    return NextResponse.redirect(`${origin}/signup?error=no_email_from_provider`)
  }

  const identifier = normalizeIdentifier(appleEmail)

  let userRecord = await kv.get<UserData>(`sai:user:${identifier}`)

  if (!userRecord) {
    userRecord = {
      identifier,
      email: appleEmail,
      firstName: appleFirstName || '',
      lastName: appleLastName || '',
      hasPaid: false,
      provider: 'apple',
      role: 'student',
      termsAccepted: true,
      marketingOptIn: false,
      createdAt: new Date().toISOString(),
    }
    await kv.set(`sai:user:${identifier}`, userRecord)
  } else if (!userRecord.firstName && appleFirstName) {
    await kv.set(`sai:user:${identifier}`, {
      ...userRecord,
      firstName: appleFirstName,
      lastName: appleLastName || userRecord.lastName,
    })
  }

  const token = await new SignJWT({ identifier })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(new TextEncoder().encode(JWT_SECRET))

  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=${origin}/?signed_in=apple"></head><body><script>window.location.href='${origin}/?signed_in=apple';</script><p>Redirecting...</p></body></html>`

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
