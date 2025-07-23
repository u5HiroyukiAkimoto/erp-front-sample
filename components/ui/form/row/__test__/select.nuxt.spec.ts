// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SelectComponent from '~/components/ui/form/row/select.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowSelect', () => {
  const defaultItems = [
    { label: '選択肢1', value: 'option1' },
    { label: '選択肢2', value: 'option2' },
    { label: '選択肢3', value: 'option3' },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'セレクトラベル'
    const wrapper = await mountSuspended(SelectComponent, {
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
    const tooltip = '選択肢を選んでください'
    const wrapper = await mountSuspended(SelectComponent, {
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
    const wrapper = await mountSuspended(SelectComponent, {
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

  // アイテムが正しく設定されるかのテスト
  it('sets items correctly', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    // アイテムが設定されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('items')).toEqual(
      defaultItems
    )
  })

  // アイテムのタイトルとバリューが正しく設定されるかのテスト
  it('sets item title and value correctly', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    // item-title属性が設定されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('itemTitle')).toBe(
      'label'
    )

    // item-value属性が設定されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('itemValue')).toBe(
      'value'
    )
  })

  // 読み取り専用モードのテスト
  it('sets readonly mode correctly', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        readonly: true,
      },
    })

    // readonly属性が設定されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('readonly')).toBe(
      true
    )
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = 'option2'
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        modelValue: initialValue,
      },
    })

    // モデル値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-select' }).props('modelValue')
    ).toBe(initialValue)
  })

  // 数値の値でのテスト
  it('supports numeric values', async () => {
    const numericItems = [
      { label: '選択肢1', value: 1 },
      { label: '選択肢2', value: 2 },
      { label: '選択肢3', value: 3 },
    ]
    const initialValue = 2
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: numericItems,
        modelValue: initialValue,
      },
    })

    // 数値の値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-select' }).props('modelValue')
    ).toBe(initialValue)
  })

  // ブール値の値でのテスト
  it('supports boolean values', async () => {
    const booleanItems = [
      { label: '有効', value: true },
      { label: '無効', value: false },
    ]
    const initialValue = true
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: booleanItems,
        modelValue: initialValue,
      },
    })

    // ブール値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-select' }).props('modelValue')
    ).toBe(initialValue)
  })

  // null値の処理テスト
  it('handles null value correctly', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
        modelValue: null,
      },
    })

    // null値でもエラーが発生しないことを確認
    expect(
      wrapper.findComponent({ name: 'v-select' }).props('modelValue')
    ).toBe(null)
  })

  // v-selectコンポーネントが正しく存在するかテスト
  it('renders v-select component', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    // v-selectコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-select' }).exists()).toBe(true)
  })

  // Vuetifyのプロパティが正しく設定されるかのテスト
  it('sets vuetify properties correctly', async () => {
    const wrapper = await mountSuspended(SelectComponent, {
      props: {
        label: 'ラベル',
        items: defaultItems,
      },
    })

    const selectComponent = wrapper.findComponent({ name: 'v-select' })

    // 基本的なプロパティが設定されているか
    expect(selectComponent.props('color')).toBe('primaryDark')
    expect(selectComponent.props('bgColor')).toBe('white')
    expect(selectComponent.props('variant')).toBe('outlined')
    expect(selectComponent.props('density')).toBe('compact')
  })
})
