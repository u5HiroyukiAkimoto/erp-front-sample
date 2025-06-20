import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useApiErrorHandling } from '~/composables/use-api-error-handling'

// useSnackbarStoreをモック化
const mockShowError = vi.fn()
vi.mock('~/stores/snackbar', () => ({
  useSnackbarStore: () => ({
    showError: mockShowError,
  }),
}))

describe('useApiErrorHandling', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // console.errorをモック化
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  const { handleApiError } = useApiErrorHandling()

  describe('handleApiError', () => {
    it('デフォルトメッセージとコードを使用する場合', () => {
      const result = handleApiError(null)

      expect(result.errorMessage).toBe('不明なエラーが発生しました。')
      expect(result.errorCode).toBe('N/A')
      expect(mockShowError).toHaveBeenCalledWith(
        '不明なエラーが発生しました。 エラーコード: N/A'
      )
    })

    it('カスタムデフォルトメッセージとコードを使用する場合', () => {
      const result = handleApiError(
        null,
        'カスタムエラーメッセージ',
        'CUSTOM_CODE'
      )

      expect(result.errorMessage).toBe('カスタムエラーメッセージ')
      expect(result.errorCode).toBe('CUSTOM_CODE')
      expect(mockShowError).toHaveBeenCalledWith(
        'カスタムエラーメッセージ エラーコード: CUSTOM_CODE'
      )
    })

    it('APIエラーデータのmessageとmetaが文字列の場合', () => {
      const error = {
        data: {
          message: 'APIエラーメッセージ',
          meta: 'API_ERROR_CODE',
        },
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('APIエラーメッセージ')
      expect(result.errorCode).toBe('API_ERROR_CODE')
      expect(mockShowError).toHaveBeenCalledWith(
        'APIエラーメッセージ エラーコード: API_ERROR_CODE'
      )
    })

    it('APIエラーデータのcodeが文字列の場合', () => {
      const error = {
        data: {
          message: 'APIエラーメッセージ',
          code: 'STRING_CODE',
        },
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('APIエラーメッセージ')
      expect(result.errorCode).toBe('STRING_CODE')
      expect(mockShowError).toHaveBeenCalledWith(
        'APIエラーメッセージ エラーコード: STRING_CODE'
      )
    })

    it('APIエラーデータのcodeが数値の場合', () => {
      const error = {
        data: {
          message: 'APIエラーメッセージ',
          code: 400,
        },
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('APIエラーメッセージ')
      expect(result.errorCode).toBe('400')
      expect(mockShowError).toHaveBeenCalledWith(
        'APIエラーメッセージ エラーコード: 400'
      )
    })

    it('エラーオブジェクトにmessageプロパティがある場合', () => {
      const error = {
        message: 'エラーオブジェクトメッセージ',
        code: 'ERROR_CODE',
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('エラーオブジェクトメッセージ')
      expect(result.errorCode).toBe('ERROR_CODE')
      expect(mockShowError).toHaveBeenCalledWith(
        'エラーオブジェクトメッセージ エラーコード: ERROR_CODE'
      )
    })

    it('エラーオブジェクトにmessageプロパティがあり、codeが数値の場合', () => {
      const error = {
        message: 'エラーオブジェクトメッセージ',
        code: 500,
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('エラーオブジェクトメッセージ')
      expect(result.errorCode).toBe('500')
      expect(mockShowError).toHaveBeenCalledWith(
        'エラーオブジェクトメッセージ エラーコード: 500'
      )
    })

    it('messageプロパティが文字列でない場合はデフォルトメッセージを使用', () => {
      const error = {
        data: {
          message: 123,
          meta: 'CODE',
        },
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('不明なエラーが発生しました。')
      expect(result.errorCode).toBe('CODE')
    })

    it('metaプロパティが文字列でない場合はcodeを使用', () => {
      const error = {
        data: {
          message: 'APIエラーメッセージ',
          meta: 123,
          code: 'BACKUP_CODE',
        },
      }

      const result = handleApiError(error)

      expect(result.errorMessage).toBe('APIエラーメッセージ')
      expect(result.errorCode).toBe('BACKUP_CODE')
    })

    it('console.errorが適切に呼ばれる', () => {
      const error = {
        data: {
          message: 'テストエラー',
          meta: 'TEST_CODE',
        },
      }

      handleApiError(error)

      expect(console.error).toHaveBeenCalledWith('Parsed API Error:', {
        message: 'テストエラー',
        code: 'TEST_CODE',
      })
    })
  })
})
