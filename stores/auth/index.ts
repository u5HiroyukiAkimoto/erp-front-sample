import { jwtDecode } from 'jwt-decode'
import type {
  UserInfo,
  JWTPayload,
  LoginCredentials,
  NewPasswordCredentials,
  AuthTokens,
  LoginResult,
  ChallengeResult,
  ForgotPasswordCredentials,
  ForgotPasswordResult,
  ConfirmForgotPasswordCredentials,
  ConfirmForgotPasswordResult,
} from '@/stores/auth/types'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<UserInfo | null>(null)
  const isAuthenticated = ref<boolean>(false)
  const challengeName = ref<string | null>(null)
  const challengeSession = ref<string | null>(null)
  const currentUsername = ref<string | null>(null) // チャレンジ時のユーザー名を保存

  // パスワードリセット用のstate
  const resetUsername = ref<string | null>(null) // パスワードリセット中のユーザー名
  const resetCodeDeliveryDestination = ref<string | null>(null) // 確認コードの送信先

  // Getters
  const isLoggedIn = computed(() => isAuthenticated.value && !!user.value)
  const userInfo = computed(() => user.value)
  const hasChallenge = computed(() => !!challengeName.value)
  const hasPasswordReset = computed(() => !!resetUsername.value)

  // Actions
  const {
    initiateAuth,
    refreshAuthTokens,
    respondToAuthChallenge,
    extractTokensFromResponse,
    forgotPassword,
    confirmForgotPassword,
  } = useCognitoAuth()
  /**
   * ユーザーログイン
   */
  const login = async (credentials: LoginCredentials): Promise<LoginResult> => {
    const response = await initiateAuth(credentials)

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

    const tokens = extractTokensFromResponse(response)
    if (tokens) {
      // 認証成功
      await setAuthTokens(tokens)
      return { success: true, challenge: false }
    }

    throw new Error('予期しないレスポンス')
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

    const response = await respondToAuthChallenge(
      challengeName.value,
      challengeSession.value,
      credentials,
      currentUsername.value
    )

    const tokens = extractTokensFromResponse(response)
    if (tokens) {
      // チャレンジ成功
      await setAuthTokens(tokens)
      challengeName.value = null
      challengeSession.value = null
      currentUsername.value = null
      return { success: true }
    }

    throw new Error('予期しないレスポンス')
  }

  /**
   * JWTトークンのexp値からCookieのmaxAgeを計算
   */
  const calculateCookieMaxAge = (token: string): number => {
    try {
      const decoded = jwtDecode<JWTPayload>(token)

      // expが存在しない場合はデフォルト値を返す
      if (!decoded.exp || typeof decoded.exp !== 'number') {
        return 60 * 60
      }

      const now = Math.floor(Date.now() / 1000)
      const expiresIn = decoded.exp - now

      // 最小1分、最大30日の範囲でクランプ
      const minAge = 60 // 1分
      const maxAge = 30 * 24 * 60 * 60 // 30日

      return Math.max(minAge, Math.min(expiresIn, maxAge))
    } catch {
      // トークンが無効な場合は1時間をデフォルトとする
      return 60 * 60
    }
  }

  /**
   * 認証トークンをCookieに保存
   */
  const setAuthTokens = async (tokens: AuthTokens) => {
    try {
      // アクセストークンからCookie有効期限を計算
      const accessTokenMaxAge = calculateCookieMaxAge(tokens.accessToken)

      // IDトークンからCookie有効期限を計算
      const idTokenMaxAge = calculateCookieMaxAge(tokens.idToken)

      // リフレッシュトークンは長期間有効なので30日固定
      const refreshTokenMaxAge = 30 * 24 * 60 * 60

      const accessTokenCookie = useCookie('access_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: accessTokenMaxAge, // JWTの有効期限に基づく
      })

      const idTokenCookie = useCookie('id_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: idTokenMaxAge, // JWTの有効期限に基づく
      })

      const refreshTokenCookie = useCookie('refresh_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: refreshTokenMaxAge, // 30日固定（リフレッシュトークンは長期間有効）
      })

      accessTokenCookie.value = tokens.accessToken
      idTokenCookie.value = tokens.idToken
      refreshTokenCookie.value = tokens.refreshToken
    } catch {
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

    // リフレッシュトークンがない場合は認証情報なしとして扱う
    if (!refreshTokenCookie.value) {
      return false
    }

    // ID/アクセストークンがない、または無効な場合はリフレッシュを試行
    if (!idTokenCookie.value || !accessTokenCookie.value) {
      return await refreshTokens()
    }

    try {
      // IDトークンからユーザー情報を取得
      const decoded = jwtDecode<JWTPayload>(idTokenCookie.value)

      // トークンの有効期限をチェック
      const now = Math.floor(Date.now() / 1000)
      if (decoded.exp < now) {
        return await refreshTokens()
      }

      // トークンが有効な場合、ユーザー情報を復元
      user.value = {
        id: decoded.sub,
        email: decoded.email,
        emailVerified: decoded.email_verified,
        givenName: decoded.given_name,
        familyName: decoded.family_name,
        departmentId: decoded['custom:department_id'],
      }

      isAuthenticated.value = true
      return true
    } catch {
      // トークンが破損している場合はリフレッシュを試行
      try {
        return await refreshTokens()
      } catch {
        await logout()
        return false
      }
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
      const response = await refreshAuthTokens(refreshTokenCookie.value)
      const tokens = extractTokensFromResponse(response)

      if (!tokens) {
        throw new Error('トークンリフレッシュに失敗')
      }

      // リフレッシュ時は既存のリフレッシュトークンを保持
      if (!tokens.refreshToken) {
        tokens.refreshToken = refreshTokenCookie.value
      }

      await setAuthTokens(tokens)
      return true
    } catch {
      await logout()
      return false
    }
  }

  /**
   * ログアウト
   */
  const logout = async () => {
    // 権限情報をクリア
    const permissionsStore = usePermissionsStore()
    permissionsStore.clearPermissions()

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

    // ログインページにリダイレクト
    await navigateTo('/login')
  }

  /**
   * チャレンジ情報をクリア
   */
  const clearChallenge = () => {
    challengeName.value = null
    challengeSession.value = null
    currentUsername.value = null
  }

  /**
   * パスワードリセット申請
   */
  const requestPasswordReset = async (
    credentials: ForgotPasswordCredentials
  ): Promise<ForgotPasswordResult> => {
    const response = await forgotPassword(credentials)

    if (response.CodeDeliveryDetails) {
      resetUsername.value = credentials.username
      resetCodeDeliveryDestination.value =
        response.CodeDeliveryDetails.Destination || null
      return {
        success: true,
        destination: response.CodeDeliveryDetails.Destination,
      }
    }

    return { success: true }
  }

  /**
   * パスワードリセット確認（確認コード + 新しいパスワード）
   */
  const confirmPasswordReset = async (
    credentials: ConfirmForgotPasswordCredentials
  ): Promise<ConfirmForgotPasswordResult> => {
    await confirmForgotPassword(credentials)

    // パスワードリセット成功時はリセット情報をクリア
    resetUsername.value = null
    resetCodeDeliveryDestination.value = null

    return { success: true }
  }

  /**
   * パスワードリセット情報をクリア
   */
  const clearPasswordReset = () => {
    resetUsername.value = null
    resetCodeDeliveryDestination.value = null
  }

  return {
    // State
    user: readonly(user),
    isAuthenticated: readonly(isAuthenticated),
    challengeName: readonly(challengeName),
    challengeSession: readonly(challengeSession),
    currentUsername: readonly(currentUsername),
    resetUsername: readonly(resetUsername),
    resetCodeDeliveryDestination: readonly(resetCodeDeliveryDestination),

    // Getters
    isLoggedIn,
    userInfo,
    hasChallenge,
    hasPasswordReset,

    // Actions
    login,
    respondToChallenge,
    setAuthTokens,
    calculateCookieMaxAge,
    loadFromCookies,
    refreshTokens,
    logout,
    clearChallenge,
    requestPasswordReset,
    confirmPasswordReset,
    clearPasswordReset,
  }
})
