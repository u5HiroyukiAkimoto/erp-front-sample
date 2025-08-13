/**
 * API エラーハンドリング用 composable
 *
 * 目的:
 *  - サーバー/クライアント両方のエラーオブジェクトからユーザ向け文言とコードを抽出し統一表示
 *  - UI 通知 (snackbar) とログ出力を一箇所に集約
 *
 * 戻り値:
 *  - handleApiError: (err, defaultMessage?, defaultCode?) => { errorMessage, errorCode }
 *
 * エラー解析優先順位:
 *   1. err.status (HTTP ステータス) による汎用メッセージ上書き
 *   2. err.data.message / err.data.meta / err.data.code
 *   3. err.message / err.code
 *
 * 使用例:
 * const { handleApiError } = useApiErrorHandling()
 * try { await apiCall() } catch(e) { const { errorMessage } = handleApiError(e) }
 */
export const useApiErrorHandling = () => {
  const snackbarStore = useSnackbarStore()
  const { showError } = snackbarStore

  /**
   * 任意のエラーオブジェクトを解析しユーザ提示用のメッセージ/コードを返す
   * @param err 捕捉したエラー (Fetch/NuxtError/独自Error など unknown を許容)
   * @param defaultMessage Fallback メッセージ (解析不能時)
   * @param defaultCode Fallback コード
   * @returns { errorMessage: string; errorCode: string }
   */
  const handleApiError = (
    err: unknown,
    defaultMessage: string = '不明なエラーが発生しました。',
    defaultCode: string = 'N/A'
  ) => {
    let errorMessage = defaultMessage
    let errorCode = defaultCode

    if (err && typeof err === 'object') {
      // HTTP ステータスコードをチェック
      if ('status' in err && typeof err.status === 'number') {
        if (err.status >= 500) {
          errorMessage =
            'サーバーで内部エラーが発生しました。時間をおいて再度お試しください。'
          errorCode = `HTTP_${err.status}`
        } else if (err.status >= 400) {
          errorMessage =
            'リクエストに問題があります。入力内容を確認してください。'
          errorCode = `HTTP_${err.status}`
        }
      }

      if ('data' in err && err.data && typeof err.data === 'object') {
        const apiErrorData = err.data as {
          message?: unknown
          meta?: unknown
          code?: unknown
        }
        if (typeof apiErrorData.message === 'string') {
          errorMessage = apiErrorData.message
        }
        if (typeof apiErrorData.meta === 'string') {
          errorCode = apiErrorData.meta
        } else if (
          apiErrorData.code &&
          (typeof apiErrorData.code === 'string' ||
            typeof apiErrorData.code === 'number')
        ) {
          errorCode = String(apiErrorData.code)
        }
      } else if ('message' in err && typeof err.message === 'string') {
        errorMessage = err.message
        const errorAsUnknown = err as { code?: unknown }
        if (
          errorAsUnknown.code &&
          (typeof errorAsUnknown.code === 'string' ||
            typeof errorAsUnknown.code === 'number')
        ) {
          errorCode = String(errorAsUnknown.code)
        }
      }
    }

    console.error('Parsed API Error:', {
      message: errorMessage,
      code: errorCode,
    })
    showError(`${errorMessage} エラーコード: ${errorCode}`)
    return { errorMessage, errorCode }
  }

  return {
    handleApiError,
  }
}
