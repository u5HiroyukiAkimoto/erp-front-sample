// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TextField from '~/components/ui/form/text-field.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormTextField', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'テストラベル'
    const wrapper = await mountSuspended(TextField, {
      props: {
        modelValue: '',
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
        modelValue: '',
        label: 'ラベル',
        tooltip,
      },
    })

    // ツールチップ用のアイコンが表示されているか
    expect(wrapper.find('[data-testid="font-awesome-icon"]').exists()).toBe(
      true
    )

    // ツールチップのテキストが設定されているか
    expect(wrapper.findComponent({ name: 'v-tooltip' }).props('text')).toBe(
      tooltip
    )
  })

  // タイプが正しく設定されるかのテスト
  it('sets input type correctly', async () => {
    const type = 'email'
    const wrapper = await mountSuspended(TextField, {
      props: {
        modelValue: '',
        label: 'ラベル',
        type,
      },
    })

    // 入力タイプが正しく設定されているか
    expect(wrapper.findComponent({ name: 'v-text-field' }).props('type')).toBe(
      type
    )
  })

  // プレフィックスが正しく表示されるかのテスト
  it('displays prefix when provided', async () => {
    const prefix = '¥'
    const wrapper = await mountSuspended(TextField, {
      props: {
        modelValue: '',
        label: 'ラベル',
        prefix,
      },
    })

    // プレフィックスが正しく設定されているか
    expect(
      wrapper.findComponent({ name: 'v-text-field' }).props('prefix')
    ).toBe(prefix)
  })

  // プレースホルダーが正しく設定されるかのテスト
  it('sets placeholder correctly', async () => {
    const placeholder = '入力してください'
    const wrapper = await mountSuspended(TextField, {
      props: {
        modelValue: '',
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが正しく設定されているか
    expect(
      wrapper.findComponent({ name: 'v-text-field' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 値変更時にイベントが発火するかのテスト
  it('emits update:modelValue event when value changes', async () => {
    const wrapper = await mountSuspended(TextField, {
      props: {
        modelValue: '',
        label: 'ラベル',
      },
    })

    // テキストフィールド内で値の変更イベントをシミュレート
    const newValue = 'テスト入力値'
    await wrapper
      .findComponent({ name: 'v-text-field' })
      .vm.$emit('update:modelValue', newValue)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([newValue])
  })
})
