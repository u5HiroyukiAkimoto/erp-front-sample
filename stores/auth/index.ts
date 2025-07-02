import { jwtDecode } from 'jwt-decode'

export interface AuthState {
  user: UserInfo | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  challengeName: string | null
  challengeSession: string | null
}

export interface UserInfo {
  id: string
  username: string
  email: string
  emailVerified: boolean
  groups: string[]
}

export interface JWTPayload {
  sub: string
  'cognito:username': string
  email: string
  email_verified: boolean
  iss: string
  'cognito:groups'?: string[]
  origin_jti: string
  aud: string
  event_id: string
  token_use: string
  auth_time: number
  exp: number
  iat: number
  jti: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface NewPasswordCredentials {
  newPassword: string
  userAttributes?: Record<string, string>
}

export interface AuthTokens {
  idToken: string
  accessToken: string
  refreshToken: string
}

export interface AuthResponse {
  tokens?: AuthTokens
  challengeName?: string
  session?: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    challengeName: null,
    challengeSession: null,
  }),

  getters: {
    isLoggedIn: (state) => state.isAuthenticated && !!state.user,
    userInfo: (state) => state.user,
    hasChallenge: (state) => !!state.challengeName,
  },

  actions: {
    /**
     * ユーザーログイン
     */
    async login(credentials: LoginCredentials) {
      this.isLoading = true
      this.error = null

      try {
        const response = await $fetch<AuthResponse>('/api/auth/login', {
          method: 'POST',
          body: credentials,
        })

        if (response.challengeName) {
          // チャレンジが必要な場合（初回ログインなど）
          this.challengeName = response.challengeName
          this.challengeSession = response.session || null
          return {
            success: true,
            challenge: true,
            challengeName: response.challengeName,
          }
        }

        if (response.tokens) {
          // 認証成功
          await this.setAuthTokens(response.tokens)
          return { success: true, challenge: false }
        }

        throw new Error('予期しないレスポンス')
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error ? error.message : 'ログインに失敗しました'
        this.error = errorMessage
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    /**
     * チャレンジレスポンス（新しいパスワード設定など）
     */
    async respondToChallenge(credentials: NewPasswordCredentials) {
      if (!this.challengeName || !this.challengeSession) {
        throw new Error('チャレンジセッションが見つかりません')
      }

      this.isLoading = true
      this.error = null

      try {
        const response = await $fetch<AuthResponse>('/api/auth/challenge', {
          method: 'POST',
          body: {
            challengeName: this.challengeName,
            session: this.challengeSession,
            newPassword: credentials.newPassword,
            userAttributes: credentials.userAttributes,
          },
        })

        if (response.tokens) {
          // チャレンジ成功
          await this.setAuthTokens(response.tokens)
          this.challengeName = null
          this.challengeSession = null
          return { success: true }
        }

        throw new Error('予期しないレスポンス')
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'パスワード設定に失敗しました'
        this.error = errorMessage
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    /**
     * トークンをセットしてユーザー情報を更新
     */
    async setAuthTokens(tokens: {
      idToken: string
      accessToken: string
      refreshToken: string
    }) {
      try {
        // IDトークンからユーザー情報を取得
        const decoded = jwtDecode<JWTPayload>(tokens.idToken)

        this.user = {
          id: decoded.sub,
          username: decoded['cognito:username'],
          email: decoded.email,
          emailVerified: decoded.email_verified,
          groups: decoded['cognito:groups'] || [],
        }

        this.isAuthenticated = true

        // Cookieにトークンを保存
        const accessTokenCookie = useCookie('access_token', {
          httpOnly: false,
          secure: true,
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 * 7, // 7日間
        })

        const idTokenCookie = useCookie('id_token', {
          httpOnly: false,
          secure: true,
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 * 7, // 7日間
        })

        const refreshTokenCookie = useCookie('refresh_token', {
          httpOnly: false,
          secure: true,
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 * 30, // 30日間
        })

        accessTokenCookie.value = tokens.accessToken
        idTokenCookie.value = tokens.idToken
        refreshTokenCookie.value = tokens.refreshToken
      } catch (error) {
        console.error('トークンの解析に失敗:', error)
        throw new Error('認証情報の処理に失敗しました')
      }
    },

    /**
     * Cookieからトークンを読み込んでユーザー情報を復元
     */
    async loadFromCookies() {
      const idTokenCookie = useCookie('id_token')
      const accessTokenCookie = useCookie('access_token')
      const refreshTokenCookie = useCookie('refresh_token')

      if (!idTokenCookie.value || !accessTokenCookie.value) {
        return false
      }

      try {
        // IDトークンからユーザー情報を取得
        const decoded = jwtDecode<JWTPayload>(idTokenCookie.value)

        // トークンの有効期限をチェック
        const now = Math.floor(Date.now() / 1000)
        if (decoded.exp < now) {
          // トークンが期限切れの場合、リフレッシュを試行
          if (refreshTokenCookie.value) {
            return await this.refreshTokens()
          }
          await this.logout()
          return false
        }

        this.user = {
          id: decoded.sub,
          username: decoded['cognito:username'],
          email: decoded.email,
          emailVerified: decoded.email_verified,
          groups: decoded['cognito:groups'] || [],
        }

        this.isAuthenticated = true
        return true
      } catch (error) {
        console.error('Cookieからの認証情報読み込みに失敗:', error)
        await this.logout()
        return false
      }
    },

    /**
     * トークンのリフレッシュ
     */
    async refreshTokens() {
      const refreshTokenCookie = useCookie('refresh_token')

      if (!refreshTokenCookie.value) {
        await this.logout()
        return false
      }

      try {
        const response = await $fetch<AuthResponse>('/api/auth/refresh', {
          method: 'POST',
          body: { refreshToken: refreshTokenCookie.value },
        })

        if (response.tokens) {
          await this.setAuthTokens(response.tokens)
          return true
        }

        throw new Error('トークンリフレッシュに失敗')
      } catch (error) {
        console.error('トークンリフレッシュエラー:', error)
        await this.logout()
        return false
      }
    },

    /**
     * ログアウト
     */
    async logout() {
      // Cookieをクリア
      const accessTokenCookie = useCookie('access_token')
      const idTokenCookie = useCookie('id_token')
      const refreshTokenCookie = useCookie('refresh_token')

      accessTokenCookie.value = null
      idTokenCookie.value = null
      refreshTokenCookie.value = null

      // ステートをリセット
      this.user = null
      this.isAuthenticated = false
      this.challengeName = null
      this.challengeSession = null
      this.error = null

      // ログインページにリダイレクト
      await navigateTo('/login')
    },

    /**
     * エラーをクリア
     */
    clearError() {
      this.error = null
    },

    /**
     * チャレンジ情報をクリア
     */
    clearChallenge() {
      this.challengeName = null
      this.challengeSession = null
    },
  },
})
