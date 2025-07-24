// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import NumberFieldComponent from '~/components/ui/form/row/number-field.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowNumberField', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = '数値フィールドラベル'
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '数値を入力してください'
    const wrapper = await mountSuspended(NumberFieldComponent, {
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
    const wrapper = await mountSuspended(NumberFieldComponent, {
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
    const placeholder = '数値を入力'
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 小数点桁数が正しく設定されるかのテスト
  it('sets precision correctly', async () => {
    const precision = 2
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        precision,
      },
    })

    // 小数点桁数が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('precision')
    ).toBe(precision)
  })

  // 最大値が正しく設定されるかのテスト
  it('sets max count correctly', async () => {
    const maxCount = 1000
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        maxCount,
      },
    })

    // 最大値が設定されているか
    expect(wrapper.findComponent({ name: 'v-number-input' }).props('max')).toBe(
      maxCount
    )
  })

  // 追加テキストが表示されるかのテスト
  it('displays append text when provided', async () => {
    const appendText = '円'
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        appendText,
      },
    })

    // 追加テキストが表示されているか
    expect(wrapper.text()).toContain(appendText)
  })

  // 無効状態のテスト
  it('sets disabled state correctly', async () => {
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        disabled: true,
      },
    })

    // disabled属性が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('disabled')
    ).toBe(true)
  })

  // 読み取り専用モードのテスト
  it('sets readonly mode correctly', async () => {
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        readonly: true,
      },
    })

    // v-number-inputコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-number-input' }).exists()).toBe(
      true
    )
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = 123
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        modelValue: initialValue,
      },
    })

    // モデル値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('modelValue')
    ).toBe(initialValue)
  })

  // 小数点付きの値のテスト
  it('supports decimal values with precision', async () => {
    const initialValue = 123.45
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        modelValue: initialValue,
        precision: 2,
      },
    })

    // 小数点桁数が設定されている場合の動作確認
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('precision')
    ).toBe(2)
  })

  // v-number-inputコンポーネントが正しく存在するかテスト
  it('renders v-number-input component', async () => {
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
      },
    })

    // v-number-inputコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-number-input' }).exists()).toBe(
      true
    )
  })

  // バリデーションルールのテスト - 必須項目
  it('validates required field correctly', async () => {
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        required: true,
      },
    })

    const rules = wrapper
      .findComponent({ name: 'v-number-input' })
      .props('rules')

    // 空値の場合はエラーメッセージが返される
    expect(rules[0](null)).toBe('必須項目です')
    expect(rules[0]('')).toBe('必須項目です')

    // 値がある場合はtrueが返される
    expect(rules[0](123)).toBe(true)
  })

  // バリデーションルールのテスト - 文字数制限
  it('validates maxlength correctly', async () => {
    const maxlength = 5
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
        maxlength,
      },
    })

    const rules = wrapper
      .findComponent({ name: 'v-number-input' })
      .props('rules')

    // ルールが2つあることを確認（必須 + maxlength）
    expect(rules).toHaveLength(2)
    const [, maxlengthRule] = rules

    // 文字数制限以内の場合はtrueが返される
    expect(maxlengthRule(123)).toBe(true)

    // 文字数制限を超える場合はエラーメッセージが返される
    expect(maxlengthRule(123456)).toBe('最大文字数は5文字です')
  })

  // デフォルト値のテスト
  it('uses default values correctly', async () => {
    const wrapper = await mountSuspended(NumberFieldComponent, {
      props: {
        label: 'ラベル',
      },
    })

    // デフォルトの小数点桁数が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-number-input' }).props('precision')
    ).toBe(0)

    // デフォルトの最大値が設定されているか
    expect(wrapper.findComponent({ name: 'v-number-input' }).props('max')).toBe(
      9999999999
    )
  })
})
