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
   * トークンをセットしてユーザー情報を更新
   */
  const setAuthTokens = async (tokens: AuthTokens) => {
    try {
      // IDトークンからユーザー情報を取得
      const decoded = jwtDecode<JWTPayload>(tokens.idToken)

      user.value = {
        id: decoded.sub,
        email: decoded.email,
        emailVerified: decoded.email_verified,
        givenName: decoded.given_name,
        familyName: decoded.family_name,
        departmentId: decoded['custom:department_id'],
      }

      isAuthenticated.value = true

      /**
       * Cookieにトークンを保存
       * Cookie自体は30日間保持し、トークンの実際の有効期限はJWT内のexpで判定
       * これによりリフレッシュトークンによる自動再取得が可能
       */
      const accessTokenCookie = useCookie('access_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60, // 30日（リフレッシュトークンと同じ期間）
      })

      const idTokenCookie = useCookie('id_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60, // 30日（リフレッシュトークンと同じ期間）
      })

      const refreshTokenCookie = useCookie('refresh_token', {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60, // 30日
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

    // リフレッシュトークンがない場合は認証情報なしとして扱う
    if (!refreshTokenCookie.value) {
      console.log('リフレッシュトークンが見つかりません')
      return false
    }

    // ID/アクセストークンがない、または無効な場合はリフレッシュを試行
    if (!idTokenCookie.value || !accessTokenCookie.value) {
      console.log(
        'ID/アクセストークンが見つかりません。リフレッシュを試行中...'
      )
      const refreshResult = await refreshTokens()
      if (refreshResult) {
        console.log('トークンのリフレッシュに成功しました')
        return true
      } else {
        console.log('トークンのリフレッシュに失敗しました')
        return false
      }
    }

    try {
      // IDトークンからユーザー情報を取得
      const decoded = jwtDecode<JWTPayload>(idTokenCookie.value)

      // トークンの有効期限をチェック
      const now = Math.floor(Date.now() / 1000)
      if (decoded.exp < now) {
        console.log('トークンの有効期限が切れています。リフレッシュを試行中...')
        // トークンが期限切れの場合、リフレッシュを試行
        const refreshResult = await refreshTokens()
        if (refreshResult) {
          console.log('トークンのリフレッシュに成功しました')
          return true
        } else {
          console.log('トークンのリフレッシュに失敗しました')
          return false
        }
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
      console.log('認証情報の復元に成功しました:', { email: decoded.email })
      return true
    } catch (err) {
      console.error('トークンの解析に失敗:', err)
      // トークンが破損している場合はリフレッシュを試行
      console.log(
        'トークンが破損している可能性があります。リフレッシュを試行中...'
      )
      try {
        const refreshResult = await refreshTokens()
        if (refreshResult) {
          console.log('トークンのリフレッシュに成功しました')
          return true
        } else {
          console.log('トークンのリフレッシュに失敗しました')
          await logout()
          return false
        }
      } catch (refreshError) {
        console.error('リフレッシュ処理でもエラーが発生:', refreshError)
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
      console.log('リフレッシュトークンが見つかりません')
      await logout()
      return false
    }

    try {
      console.log('リフレッシュトークンを使用してトークンを更新中...')
      const response = await refreshAuthTokens(refreshTokenCookie.value)
      const tokens = extractTokensFromResponse(response)
      if (tokens) {
        // リフレッシュ時は既存のリフレッシュトークンを保持
        if (!tokens.refreshToken) {
          tokens.refreshToken = refreshTokenCookie.value
          console.log('既存のリフレッシュトークンを保持しました')
        }

        await setAuthTokens(tokens)
        console.log('トークンの更新に成功しました')
        return true
      }

      throw new Error('トークンリフレッシュに失敗')
    } catch (err) {
      console.error('トークンリフレッシュエラー:', err)
      console.log(
        'リフレッシュトークンが無効または期限切れのため、ログアウトします'
      )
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
    loadFromCookies,
    refreshTokens,
    logout,
    clearChallenge,
    requestPasswordReset,
    confirmPasswordReset,
    clearPasswordReset,
  }
})
