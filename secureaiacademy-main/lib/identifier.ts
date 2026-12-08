// Shared helper — normalizes the "Email or Mobile Number" identifier field

export function normalizeIdentifier(input: string): string {
  const trimmed = input.trim()
  if (trimmed.includes('@')) {
    return trimmed.toLowerCase()
  }
  // Mobile number — strip spaces, dashes, parentheses, keep leading +
  return trimmed.replace(/[\s\-()]/g, '')
}

export function isEmail(identifier: string): boolean {
  return identifier.includes('@')
}

export interface UserData {
  identifier: string
  email?: string
  mobile?: string
  firstName?: string
  lastName?: string
  passwordHash?: string
  role?: 'student' | 'working_professional'
  termsAccepted?: boolean
  marketingOptIn?: boolean
  hasPaid: boolean
  paymentId?: string
  provider: 'password' | 'google' | 'microsoft' | 'apple'
  createdAt: string
}
