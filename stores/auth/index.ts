import { jwtDecode } from 'jwt-decode'
import { useCognitoAuth } from '~/composables/auth/use-cognito-auth'
import type {
  UserInfo,
  JWTPayload,
  LoginCredentials,
  NewPasswordCredentials,
  AuthTokens,
  LoginResult,
  ChallengeResult,
} from './types'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<UserInfo | null>(null)
  const isAuthenticated = ref<boolean>(false)
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const challengeName = ref<string | null>(null)
  const challengeSession = ref<string | null>(null)
  const currentUsername = ref<string | null>(null) // チャレンジ時のユーザー名を保存

  // Getters
  const isLoggedIn = computed(() => isAuthenticated.value && !!user.value)
  const userInfo = computed(() => user.value)
  const hasChallenge = computed(() => !!challengeName.value)

  // Actions
  /**
   * ユーザーログイン
   */
  const login = async (credentials: LoginCredentials): Promise<LoginResult> => {
    isLoading.value = true
    error.value = null

    try {
      const cognitoAuth = useCognitoAuth()
      const response = await cognitoAuth.initiateAuth(credentials)

      if (response.ChallengeName) {
        // チャレンジが必要な場合（初回ログインなど）
        challengeName.value = response.ChallengeName
        challengeSession.value = response.Session || null
        currentUsername.value = credentials.username // ユーザー名を保存
        return {
          success: true,
          challenge: true,
          challengeName: response.ChallengeName,
        }
      }

      const tokens = cognitoAuth.extractTokensFromResponse(response)
      if (tokens) {
        // 認証成功
        await setAuthTokens(tokens)
        return { success: true, challenge: false }
      }

      throw new Error('予期しないレスポンス')
    } catch (err) {
      const cognitoAuth = useCognitoAuth()
      const errorMessage = cognitoAuth.formatCognitoError(err as Error)
      error.value = errorMessage
      return { success: false, error: error.value || undefined }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * チャレンジレスポンス（新しいパスワード設定など）
   */
  const respondToChallenge = async (
    credentials: NewPasswordCredentials
  ): Promise<ChallengeResult> => {
    if (
      !challengeName.value ||
      !challengeSession.value ||
      !currentUsername.value
    ) {
      throw new Error('チャレンジセッションが見つかりません')
    }

    isLoading.value = true
    error.value = null

    try {
      const cognitoAuth = useCognitoAuth()
      const response = await cognitoAuth.respondToAuthChallenge(
        challengeName.value,
        challengeSession.value,
        credentials,
        currentUsername.value
      )

      const tokens = cognitoAuth.extractTokensFromResponse(response)
      if (tokens) {
        // チャレンジ成功
        await setAuthTokens(tokens)
        challengeName.value = null
        challengeSession.value = null
        currentUsername.value = null
        return { success: true }
      }

      throw new Error('予期しないレスポンス')
    } catch (err) {
      const cognitoAuth = useCognitoAuth()
      const errorMessage = cognitoAuth.formatCognitoError(err as Error)
      error.value = errorMessage
      return { success: false, error: error.value || undefined }
    } finally {
      isLoading.value = false
    }
  }

  /**
   * トークンをセットしてユーザー情報を更新
   */
  const setAuthTokens = async (tokens: AuthTokens) => {
    try {
      // IDトークンからユーザー情報を取得
      const decoded = jwtDecode<JWTPayload>(tokens.idToken)

      user.value = {
        id: decoded.sub,
        username: decoded['cognito:username'],
        email: decoded.email,
        emailVerified: decoded.email_verified,
        groups: decoded['cognito:groups'] || [],
      }

      isAuthenticated.value = true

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
    } catch (err) {
      console.error('トークンの解析に失敗:', err)
      throw new Error('認証情報の処理に失敗しました')
    }
  }

  /**
   * Cookieからトークンを読み込んでユーザー情報を復元
   */
  const loadFromCookies = async (): Promise<boolean> => {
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
          return await refreshTokens()
        }
        await logout()
        return false
      }

      user.value = {
        id: decoded.sub,
        username: decoded['cognito:username'],
        email: decoded.email,
        emailVerified: decoded.email_verified,
        groups: decoded['cognito:groups'] || [],
      }

      isAuthenticated.value = true
      return true
    } catch (err) {
      console.error('Cookieからの認証情報読み込みに失敗:', err)
      await logout()
      return false
    }
  }

  /**
   * トークンのリフレッシュ
   */
  const refreshTokens = async (): Promise<boolean> => {
    const refreshTokenCookie = useCookie('refresh_token')

    if (!refreshTokenCookie.value) {
      await logout()
      return false
    }

    try {
      const cognitoAuth = useCognitoAuth()
      const response = await cognitoAuth.refreshAuthTokens(
        refreshTokenCookie.value
      )

      const tokens = cognitoAuth.extractTokensFromResponse(response)
      if (tokens) {
        await setAuthTokens(tokens)
        return true
      }

      throw new Error('トークンリフレッシュに失敗')
    } catch (err) {
      console.error('トークンリフレッシュエラー:', err)
      await logout()
      return false
    }
  }

  /**
   * ログアウト
   */
  const logout = async () => {
    // Cookieをクリア
    const accessTokenCookie = useCookie('access_token')
    const idTokenCookie = useCookie('id_token')
    const refreshTokenCookie = useCookie('refresh_token')

    accessTokenCookie.value = null
    idTokenCookie.value = null
    refreshTokenCookie.value = null

    // ステートをリセット
    user.value = null
    isAuthenticated.value = false
    challengeName.value = null
    challengeSession.value = null
    currentUsername.value = null
    error.value = null

    // ログインページにリダイレクト
    await navigateTo('/login')
  }

  /**
   * エラーをクリア
   */
  const clearError = () => {
    error.value = null
  }

  /**
   * チャレンジ情報をクリア
   */
  const clearChallenge = () => {
    challengeName.value = null
    challengeSession.value = null
    currentUsername.value = null
  }

  return {
    // State
    user: readonly(user),
    isAuthenticated: readonly(isAuthenticated),
    isLoading: readonly(isLoading),
    error: readonly(error),
    challengeName: readonly(challengeName),
    challengeSession: readonly(challengeSession),
    currentUsername: readonly(currentUsername),

    // Getters
    isLoggedIn,
    userInfo,
    hasChallenge,

    // Actions
    login,
    respondToChallenge,
    setAuthTokens,
    loadFromCookies,
    refreshTokens,
    logout,
    clearError,
    clearChallenge,
  }
})
