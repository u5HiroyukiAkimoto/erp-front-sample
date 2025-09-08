// @noErrors
import { it, expect, describe, beforeAll, afterAll, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import LoadingComponent from '~/components/ui/loading.vue'

// JSDOM で存在しない API をモック
beforeAll(() => {
  if (!window.visualViewport) {
    // @ts-ignore
    window.visualViewport = {
      width: 1024,
      height: 768,
      scale: 1,
      offsetLeft: 0,
      offsetTop: 0,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
  }

  if (!window.ResizeObserver) {
    // @ts-ignore
    window.ResizeObserver = class {
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
    }
  }
})

afterAll(() => {
  // クリーンアップ（任意）
  // @ts-ignore
  window.visualViewport = undefined // @ts-ignore
  window.ResizeObserver = undefined
})

describe('UiLoading', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly when isFetching is false', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: false,
      },
    })

    // v-overlayコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-overlay' }).exists()).toBe(true)

    // model-valueがfalseに設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-overlay' }).props('modelValue')
    ).toBe(false)
  })

  // ローディング表示のテスト
  it('shows loading overlay when isFetching is true', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: true,
      },
    })

    // model-valueがtrueに設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-overlay' }).props('modelValue')
    ).toBe(true)
  })

  // v-overlayの属性が正しく設定されているかのテスト
  it('sets v-overlay attributes correctly', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: true,
      },
    })

    const overlay = wrapper.findComponent({ name: 'v-overlay' })

    // persistent属性が設定されているか確認
    expect(overlay.props('persistent')).toBe(true)

    // scrim属性が正しく設定されているか確認
    expect(overlay.props('scrim')).toBe('blue-grey-darken-1')

    // v-overlayコンポーネントが存在することを確認
    expect(overlay.exists()).toBe(true)
  })

  // v-progress-circularが表示されるかのテスト
  it('renders progress circular component', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: true,
      },
    })

    // v-progress-circularコンポーネントが存在するか確認
    expect(
      wrapper.findComponent({ name: 'v-progress-circular' }).exists()
    ).toBe(true)
  })

  // v-progress-circularの属性が正しく設定されているかのテスト
  it('sets v-progress-circular attributes correctly', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: true,
      },
    })

    const progressCircular = wrapper.findComponent({
      name: 'v-progress-circular',
    })

    // size属性が正しく設定されているか確認
    expect(progressCircular.props('size')).toBe(50)

    // color属性が正しく設定されているか確認
    expect(progressCircular.props('color')).toBe('primaryDark')

    // indeterminate属性が設定されているか確認
    expect(progressCircular.props('indeterminate')).toBe(true)
  })

  // デフォルトプロパティのテスト
  it('uses default props correctly', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: false, // デフォルト値と同じ値を明示的に設定
      },
    })

    // デフォルトでisFetchingがfalseになっているか確認
    expect(
      wrapper.findComponent({ name: 'v-overlay' }).props('modelValue')
    ).toBe(false)
  })

  // プロパティの変更に対する反応のテスト
  it('responds to prop changes', async () => {
    const wrapper = await mountSuspended(LoadingComponent, {
      props: {
        isFetching: false,
      },
    })

    // 初期状態でmodel-valueがfalseであることを確認
    expect(
      wrapper.findComponent({ name: 'v-overlay' }).props('modelValue')
    ).toBe(false)

    // プロパティを変更
    await wrapper.setProps({ isFetching: true })

    // model-valueがtrueに変更されたことを確認
    expect(
      wrapper.findComponent({ name: 'v-overlay' }).props('modelValue')
    ).toBe(true)
  })
})
