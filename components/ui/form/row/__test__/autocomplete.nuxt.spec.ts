// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AutocompleteComponent from '~/components/ui/form/row/autocomplete.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowAutocomplete', () => {
  const defaultItems = [
    { title: '項目1', value: 1 },
    { title: '項目2', value: 2 },
    { title: '項目3', value: 3 },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'オートコンプリートラベル'
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label,
        items: defaultItems,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '項目を選択してください'
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        tooltip,
        items: defaultItems,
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
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        required: true,
        items: defaultItems,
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
    const placeholder = '項目を選択'
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        placeholder,
        items: defaultItems,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('placeholder')
    ).toBe(placeholder)
  })

  // アイテムが正しく設定されるかのテスト
  it('sets items correctly', async () => {
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    // アイテムが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('items')
    ).toEqual(defaultItems)
  })

  // 読み取り専用モードのテスト
  it('sets readonly mode correctly', async () => {
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        readonly: true,
      },
    })

    // readonly属性が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('readonly')
    ).toBe(true)
  })

  // 複数選択モードのテスト
  it('supports multiple selection', async () => {
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        multiple: true,
        chips: true,
      },
    })

    // multiple属性が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('multiple')
    ).toBe(true)

    // chips属性が設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('chips')
    ).toBe(true)
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = 1
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        modelValue: initialValue,
      },
    })

    // モデル値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('modelValue')
    ).toBe(initialValue)
  })

  // v-autocompleteコンポーネントが正しく存在するかテスト
  it('renders v-autocomplete component', async () => {
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    // v-autocompleteコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-autocomplete' }).exists()).toBe(
      true
    )
  })

  // バリデーションルールのテスト - 必須項目
  it('validates required field correctly', async () => {
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        required: true,
      },
    })

    const rules = wrapper
      .findComponent({ name: 'v-autocomplete' })
      .props('rules')

    // 空文字の場合はエラーメッセージが返される
    expect(rules[0]('')).toBe('必須項目です')

    // 値がある場合はtrueが返される
    expect(rules[0](1)).toBe(true)
  })

  // バリデーションルールのテスト - 文字数制限
  it('validates maxlength correctly', async () => {
    const maxlength = 5
    const wrapper = await mountSuspended(AutocompleteComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        maxlength,
      },
    })

    const rules = wrapper
      .findComponent({ name: 'v-autocomplete' })
      .props('rules')

    // ルールが2つあることを確認（必須 + maxlength）
    expect(rules).toHaveLength(2)
    const [, maxlengthRule] = rules

    // 文字数制限以内の場合はtrueが返される
    expect(maxlengthRule('test')).toBe(true)

    // 文字数制限を超える場合はエラーメッセージが返される
    expect(maxlengthRule('testtesttest')).toBe('最大文字数は5文字です')
  })
})
