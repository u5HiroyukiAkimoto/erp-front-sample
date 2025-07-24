// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DisplayComponent from '~/components/ui/form/row/display.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowDisplay', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = '表示ラベル'
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '表示用のツールチップ'
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        tooltip,
      },
    })

    // ツールチップ用のアイコンが表示されているか
    expect(wrapper.html()).toContain('font-awesome-icon')

    // ツールチップのテキストが設定されているか
    expect(wrapper.findComponent({ name: 'v-tooltip' }).props('text')).toBe(
      tooltip
    )
  })

  // モデル値が表示されるかのテスト
  it('displays model value correctly', async () => {
    const modelValue = 'テスト値'
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue,
      },
    })

    // モデル値が表示されているか
    expect(wrapper.text()).toContain(modelValue)
  })

  // 数値が表示されるかのテスト
  it('displays numeric value correctly', async () => {
    const modelValue = 12345
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue,
      },
    })

    // 数値が表示されているか
    expect(wrapper.text()).toContain('12345')
  })

  // 配列が表示されるかのテスト
  it('displays array value correctly', async () => {
    const modelValue = ['項目1', '項目2', '項目3']
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue,
      },
    })

    // 配列が表示されているか（JSON形式での表示を確認）
    expect(wrapper.text()).toContain('項目1')
    expect(wrapper.text()).toContain('項目2')
    expect(wrapper.text()).toContain('項目3')
  })

  // 追加テキストが表示されるかのテスト
  it('displays append text when provided', async () => {
    const appendText = '円'
    const modelValue = '1000'
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue,
        appendText,
      },
    })

    // 追加テキストが表示されているか
    expect(wrapper.text()).toContain(appendText)
    expect(wrapper.text()).toContain(modelValue)
  })

  // カラム数が正しく設定されるかのテスト
  it('sets column layout correctly', async () => {
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        cols: 6,
        col: 2,
      },
    })

    // グリッドクラスが正しく設定されているか
    expect(wrapper.find('.grid-cols-6').exists()).toBe(true)
    expect(wrapper.find('.col-span-2').exists()).toBe(true)
    expect(wrapper.find('.col-span-4').exists()).toBe(true)
  })

  // デフォルトのカラム設定のテスト
  it('uses default column layout', async () => {
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
      },
    })

    // デフォルトのグリッドクラスが設定されているか
    expect(wrapper.find('.grid-cols-3').exists()).toBe(true)
  })

  // null値の処理テスト
  it('handles null value correctly', async () => {
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue: null,
      },
    })

    // null値でもエラーが発生しないことを確認
    expect(wrapper.exists()).toBe(true)
  })

  // 空文字列の処理テスト
  it('handles empty string correctly', async () => {
    const wrapper = await mountSuspended(DisplayComponent, {
      props: {
        label: 'ラベル',
        modelValue: '',
      },
    })

    // 空文字列でもエラーが発生しないことを確認
    expect(wrapper.exists()).toBe(true)
  })
})
