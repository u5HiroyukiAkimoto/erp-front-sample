export type AuthState = {
  user: UserInfo | null
  isAuthenticated: boolean
  challengeName: string | null
  challengeSession: string | null
}

export type UserInfo = {
  id: string
  email: string
  emailVerified: boolean
  givenName?: string
  familyName?: string
  departmentId?: string
}

export type JWTPayload = {
  sub: string
  email: string
  email_verified: boolean
  iss: string
  given_name?: string
  family_name?: string
  'custom:department_id'?: string
  origin_jti: string
  aud: string
  event_id: string
  token_use: string
  auth_time: number
  exp: number
  iat: number
  jti: string
}

export type LoginCredentials = {
  username: string
  password: string
}

export type NewPasswordCredentials = {
  newPassword: string
  userAttributes?: Record<string, string>
}

export type AuthTokens = {
  idToken: string
  accessToken: string
  refreshToken: string
}

export type AuthResponse = {
  tokens?: AuthTokens
  challengeName?: string
  session?: string
}

export type LoginResult = {
  success: boolean
  challenge?: boolean
  challengeName?: string
}

export type ChallengeResult = {
  success: boolean
}

export type ForgotPasswordCredentials = {
  username: string
}

export type ForgotPasswordResult = {
  success: boolean
  destination?: string
}

export type ConfirmForgotPasswordCredentials = {
  username: string
  confirmationCode: string
  newPassword: string
}

export type ConfirmForgotPasswordResult = {
  success: boolean
}
