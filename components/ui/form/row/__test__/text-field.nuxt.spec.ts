// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TextField from '~/components/ui/form/row/text-field.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowTextField', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'テストラベル'
    const wrapper = await mountSuspended(TextField, {
      props: {
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'テストツールチップ'
    const wrapper = await mountSuspended(TextField, {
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

  // 必須マークが表示されるかのテスト
  it('shows required mark when required prop is true', async () => {
    const wrapper = await mountSuspended(TextField, {
      props: {
        label: 'ラベル',
        required: true,
      },
    })

    // アスタリスクアイコンが表示されているか
    expect(
      wrapper
        .find('[data-testid="font-awesome-icon"][icon="fas,asterisk"]')
        .exists()
    ).toBe(true)
  })

  // プレースホルダーが正しく設定されるかのテスト
  it('sets placeholder correctly', async () => {
    const placeholder = 'テスト入力'
    const wrapper = await mountSuspended(TextField, {
      props: {
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-text-field' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 追加テキストが表示されるかのテスト
  it('displays append text when provided', async () => {
    const appendText = '円'
    const wrapper = await mountSuspended(TextField, {
      props: {
        label: 'ラベル',
        appendText,
      },
    })

    // 追加テキストが表示されているか
    expect(wrapper.text()).toContain(appendText)
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = 'テスト値'
    const wrapper = await mountSuspended(TextField, {
      props: {
        label: 'ラベル',
        modelValue: initialValue,
      },
    })

    // プロパティが正しく設定されているか検証
    expect(
      wrapper.findComponent({ name: 'v-text-field' }).props('modelValue')
    ).toBe(initialValue)
  })
})
