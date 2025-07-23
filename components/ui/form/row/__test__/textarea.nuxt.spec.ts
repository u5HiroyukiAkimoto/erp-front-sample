// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TextArea from '~/components/ui/form/row/textarea.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowTextarea', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'テキストエリアラベル'
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'テキストエリアのツールチップ'
    const wrapper = await mountSuspended(TextArea, {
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
    const wrapper = await mountSuspended(TextArea, {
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
    const placeholder = 'ここにテキストを入力'
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-textarea' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 行数が正しく設定されるかのテスト
  it('sets rows correctly', async () => {
    const rows = 5
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        rows,
      },
    })

    // 行数が設定されているか
    expect(wrapper.findComponent({ name: 'v-textarea' }).props('rows')).toBe(
      rows
    )
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = 'テスト初期値'
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        modelValue: initialValue,
      },
    })

    // プロパティが正しく設定されているか検証
    expect(
      wrapper.findComponent({ name: 'v-textarea' }).props('modelValue')
    ).toBe(initialValue)
  })

  // 最大文字数制限のテスト
  it('sets maxlength correctly', async () => {
    const maxlength = 200
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        maxlength,
      },
    })

    // バリデーションルールに最大文字数制限が含まれているか
    const rules = wrapper.findComponent({ name: 'v-textarea' }).props('rules')
    expect(rules).toBeDefined()
    expect(Array.isArray(rules)).toBe(true)
  })

  // v-textareaコンポーネントが正しく存在するかテスト
  it('renders v-textarea component', async () => {
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
      },
    })

    // v-textareaコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-textarea' }).exists()).toBe(true)
  })

  // バリデーションルールのテスト - 必須項目
  it('validates required field correctly', async () => {
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        required: true,
      },
    })

    const rules = wrapper.findComponent({ name: 'v-textarea' }).props('rules')

    // 必須バリデーションルールを特定
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const requiredRule = rules.find((rule: any) => rule('') === '必須項目です')
    expect(requiredRule).toBeDefined()

    // 空文字の場合はエラーメッセージが返される
    expect(requiredRule('')).toBe('必須項目です')

    // 値がある場合はtrueが返される
    expect(requiredRule('テスト文字列')).toBe(true)
  })

  // バリデーションルールのテスト - 文字数制限
  it('validates maxlength correctly', async () => {
    const maxlength = 5
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        maxlength,
      },
    })

    const rules = wrapper.findComponent({ name: 'v-textarea' }).props('rules')

    // ルールが2つあることを確認（必須 + maxlength）
    expect(rules).toHaveLength(2)
    const [, maxlengthRule] = rules

    // 文字数制限以内の場合はtrueが返される
    expect(maxlengthRule('テスト')).toBe(true)

    // 文字数制限を超える場合はエラーメッセージが返される
    expect(maxlengthRule('テストテストテスト')).toBe('最大文字数は5文字です')
  })

  // デフォルト値のテスト
  it('uses default values correctly', async () => {
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
      },
    })

    // デフォルトの行数が設定されているか
    expect(wrapper.findComponent({ name: 'v-textarea' }).props('rows')).toBe(3)
  })
})
