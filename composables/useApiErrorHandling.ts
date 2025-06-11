export const useApiErrorHandling = () => {
  const snackbarStore = useSnackbarStore()
  const { showError } = snackbarStore

  const handleApiError = (
    err: unknown,
    defaultMessage: string = '不明なエラーが発生しました。',
    defaultCode: string = 'N/A'
  ) => {
    console.error('Raw API Error:', err)

    let errorMessage = defaultMessage
    let errorCode = defaultCode

    if (err && typeof err === 'object') {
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
