import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSnackbarStore } from '~/stores/snackbar'

describe('useSnackbarStore', () => {
  let store: ReturnType<typeof useSnackbarStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useSnackbarStore()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('すべての値が正しく初期化される', () => {
      expect(store.visible).toBe(false)
      expect(store.message).toBe('')
      expect(store.color).toBe('success')
      expect(store.timeout).toBe(3000)
    })
  })

  describe('showMessage', () => {
    it('メッセージを表示できる', () => {
      store.showMessage('テストメッセージ', 'info', 5000)

      expect(store.visible).toBe(true)
      expect(store.message).toBe('テストメッセージ')
      expect(store.color).toBe('info')
      expect(store.timeout).toBe(5000)
    })

    it('デフォルト値でメッセージを表示できる', () => {
      store.showMessage('テストメッセージ')

      expect(store.visible).toBe(true)
      expect(store.message).toBe('テストメッセージ')
      expect(store.color).toBe('success')
      expect(store.timeout).toBe(3000)
    })
  })

  describe('showSuccess', () => {
    it('成功メッセージを表示できる', () => {
      store.showSuccess('成功しました')

      expect(store.visible).toBe(true)
      expect(store.message).toBe('成功しました')
      expect(store.color).toBe('success')
      expect(store.timeout).toBe(3000)
    })

    it('カスタムタイムアウトで成功メッセージを表示できる', () => {
      store.showSuccess('成功しました', 5000)

      expect(store.visible).toBe(true)
      expect(store.message).toBe('成功しました')
      expect(store.color).toBe('success')
      expect(store.timeout).toBe(5000)
    })
  })

  describe('showError', () => {
    it('エラーメッセージを表示できる', () => {
      store.showError('エラーが発生しました')

      expect(store.visible).toBe(true)
      expect(store.message).toBe('エラーが発生しました')
      expect(store.color).toBe('error')
      expect(store.timeout).toBe(3000)
    })

    it('カスタムタイムアウトでエラーメッセージを表示できる', () => {
      store.showError('エラーが発生しました', 10000)

      expect(store.visible).toBe(true)
      expect(store.message).toBe('エラーが発生しました')
      expect(store.color).toBe('error')
      expect(store.timeout).toBe(10000)
    })
  })

  describe('hideMessage', () => {
    it('メッセージを非表示にできる', () => {
      // まずメッセージを表示
      store.showMessage('テストメッセージ')
      expect(store.visible).toBe(true)

      // メッセージを非表示
      store.hideMessage()
      expect(store.visible).toBe(false)
    })

    it('非表示時にメッセージなど他の値は変更されない', () => {
      store.showMessage('テストメッセージ', 'warning', 5000)
      store.hideMessage()

      expect(store.visible).toBe(false)
      expect(store.message).toBe('テストメッセージ') // 変更されない
      expect(store.color).toBe('warning') // 変更されない
      expect(store.timeout).toBe(5000) // 変更されない
    })
  })

  describe('複数回の操作', () => {
    it('複数回メッセージを表示しても正しく更新される', () => {
      // 最初のメッセージ
      store.showMessage('最初のメッセージ', 'info')
      expect(store.message).toBe('最初のメッセージ')
      expect(store.color).toBe('info')

      // 2番目のメッセージ
      store.showSuccess('成功メッセージ')
      expect(store.message).toBe('成功メッセージ')
      expect(store.color).toBe('success')

      // 3番目のメッセージ
      store.showError('エラーメッセージ')
      expect(store.message).toBe('エラーメッセージ')
      expect(store.color).toBe('error')
    })
  })
})
