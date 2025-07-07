/**
 * 認証付きAPI呼び出し用のComposable
 */
export const useAuthenticatedFetch = () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)
  const { refreshTokens, logout } = authStore

  /**
   * 認証付きのfetch関数
   */
  const authenticatedFetch = async <T = unknown>(
    url: string,
    options: Parameters<typeof $fetch>[1] = {}
  ): Promise<T> => {
    // ログイン状態チェック
    if (!isLoggedIn.value) {
      throw new Error('認証が必要です')
    }

    // トークンの有効性チェック
    if (await isTokenExpired()) {
      try {
        await refreshTokens()
      } catch {
        await logout()
        throw new Error('認証の有効期限が切れています')
      }
    }

    // 相対パスの場合はBASE_URLを付加
    const fullUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`

    // アクセストークンをヘッダーに追加
    const accessTokenCookie = useCookie('access_token')
    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    }

    if (accessTokenCookie.value) {
      headers.Authorization = `Bearer ${accessTokenCookie.value}`
    }

    try {
      const response = await $fetch<T>(fullUrl, {
        ...options,
        headers,
      })
      return response
    } catch (error: unknown) {
      // 401エラーの場合、一度だけリフレッシュを試行
      const fetchError = error as { status?: number; statusCode?: number }
      if (fetchError.status === 401 || fetchError.statusCode === 401) {
        try {
          await refreshTokens()

          // リフレッシュ後にトークンを更新してリトライ
          const newAccessToken = useCookie('access_token')
          if (newAccessToken.value) {
            headers.Authorization = `Bearer ${newAccessToken.value}`
          }

          return await $fetch<T>(fullUrl, {
            ...options,
            headers,
          })
        } catch {
          await logout()
          throw new Error('認証の有効期限が切れています')
        }
      }
      throw error
    }
  }

  /**
   * GET リクエスト
   */
  const get = <T = unknown>(
    url: string,
    options?: Parameters<typeof $fetch>[1]
  ): Promise<T> => {
    return authenticatedFetch<T>(url, { ...options, method: 'GET' })
  }

  /**
   * POST リクエスト
   */
  const post = <T = unknown>(
    url: string,
    data?: unknown,
    options?: Parameters<typeof $fetch>[1]
  ): Promise<T> => {
    return authenticatedFetch<T>(url, {
      ...options,
      method: 'POST',
      body: data as BodyInit,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers as Record<string, string>),
      },
    })
  }

  /**
   * PUT リクエスト
   */
  const put = <T = unknown>(
    url: string,
    data?: unknown,
    options?: Parameters<typeof $fetch>[1]
  ): Promise<T> => {
    return authenticatedFetch<T>(url, {
      ...options,
      method: 'PUT',
      body: data as BodyInit,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers as Record<string, string>),
      },
    })
  }

  /**
   * DELETE リクエスト
   */
  const del = <T = unknown>(
    url: string,
    options?: Parameters<typeof $fetch>[1]
  ): Promise<T> => {
    return authenticatedFetch<T>(url, { ...options, method: 'DELETE' })
  }

  /**
   * トークンの有効期限をチェック
   */
  async function isTokenExpired(): Promise<boolean> {
    const accessTokenCookie = useCookie('access_token')
    if (!accessTokenCookie.value) return true

    try {
      // JWTトークンの有効期限をチェック
      const payload = JSON.parse(atob(accessTokenCookie.value.split('.')[1]))
      const exp = payload.exp * 1000 // 秒をミリ秒に変換
      const now = Date.now()

      // 有効期限の5分前にリフレッシュを実行
      return now >= exp - 5 * 60 * 1000
    } catch (error) {
      console.error('トークンの解析に失敗:', error)
      return true
    }
  }

  return {
    authenticatedFetch,
    get,
    post,
    put,
    delete: del,
  }
}
