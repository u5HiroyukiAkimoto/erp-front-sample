import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import DepartmentEditForm from '~/components/containers/departments/edit/form.vue'

describe('DepartmentEditForm - Nuxt Integration Tests', () => {
  const mockNavigateTo = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    mockNuxtImport('navigateTo', () => mockNavigateTo)
  })

  describe('編集モード', () => {
    beforeEach(() => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-edit',
        params: { id: '1' },
      }))
    })

    it('編集モードでコンポーネントが正常にマウントされる', async () => {
      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: {
              template: '<div data-testid="loading">Loading...</div>',
            },
            UiDepartmentsEditForm: {
              template: '<form data-testid="department-form"></form>',
              props: ['modelValue'],
              emits: ['submit', 'cancel', 'delete'],
            },
          },
        },
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('[data-testid="loading"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="department-form"]').exists()).toBe(
        true
      )
    })

    it('キャンセルイベントで正しいナビゲーションが実行される', async () => {
      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: {
              template:
                '<form><button @click="$emit(\'cancel\')" data-testid="cancel-btn">Cancel</button></form>',
              emits: ['cancel'],
            },
          },
        },
      })

      const form = wrapper.findComponent({ name: 'UiDepartmentsEditForm' })
      await form.vm.$emit('cancel')

      expect(mockNavigateTo).toHaveBeenCalledWith({
        name: 'masters-departments',
      })
    })
  })

  describe('新規作成モード', () => {
    beforeEach(() => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-new',
        params: {},
      }))
    })

    it('新規作成モードでコンポーネントが正常にマウントされる', async () => {
      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: true,
          },
        },
      })

      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('フォームイベント', () => {
    beforeEach(() => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-edit',
        params: { id: '1' },
      }))
    })

    it('送信イベントが正しく処理される', async () => {
      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: {
              template:
                '<form @submit.prevent="$emit(\'submit\')" data-testid="form"><button type="submit">Submit</button></form>',
              emits: ['submit'],
            },
          },
        },
      })

      const form = wrapper.findComponent({ name: 'UiDepartmentsEditForm' })
      expect(form.exists()).toBe(true)

      // Emit submit event
      await form.vm.$emit('submit')

      // The actual submission logic would be tested in unit tests
      // This just verifies the event structure is working
    })

    it('削除イベントが正しく処理される', async () => {
      // Mock confirm to return false (cancel)
      vi.stubGlobal(
        'confirm',
        vi.fn(() => false)
      )

      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: {
              template:
                '<form><button @click="$emit(\'delete\')" data-testid="delete-btn">Delete</button></form>',
              emits: ['delete'],
            },
          },
        },
      })

      const form = wrapper.findComponent({ name: 'UiDepartmentsEditForm' })
      await form.vm.$emit('delete')

      // Verify confirm was called
      expect(window.confirm).toHaveBeenCalledWith('本当に削除しますか？')
    })
  })

  describe('リアクティブ状態', () => {
    beforeEach(() => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-edit',
        params: { id: '1' },
      }))
    })

    it('ローディング状態が正しく管理される', async () => {
      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: {
              template:
                '<div v-if="isFetching" data-testid="loading">Loading...</div>',
              props: ['isFetching'],
            },
            UiDepartmentsEditForm: true,
          },
        },
      })

      const loadingComponent = wrapper.findComponent({ name: 'UiLoading' })
      expect(loadingComponent.exists()).toBe(true)

      // The loading state would be managed by the component's internal logic
      // This verifies the component structure is correct
    })
  })

  describe('ルートパラメータ', () => {
    it('編集モードでIDパラメータが正しく処理される', async () => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-edit',
        params: { id: '123' },
      }))

      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: true,
          },
        },
      })

      expect(wrapper.exists()).toBe(true)
      // The ID would be used internally by the component
      // This verifies the component can handle different ID values
    })

    it('新規作成モードでパラメータがない場合も正常に動作する', async () => {
      mockNuxtImport('useRoute', () => () => ({
        name: 'masters-departments-new',
        params: {},
      }))

      const wrapper = await mountSuspended(DepartmentEditForm, {
        global: {
          stubs: {
            UiLoading: true,
            UiDepartmentsEditForm: true,
          },
        },
      })

      expect(wrapper.exists()).toBe(true)
    })
  })
})
