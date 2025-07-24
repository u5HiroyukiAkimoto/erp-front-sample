// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Autocomplete from '~/components/ui/form/autocomplete.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormAutocomplete', () => {
  const mockItems = [
    { value: '1', title: '選択肢1' },
    { value: '2', title: '選択肢2' },
    { value: '3', title: '選択肢3' },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'オートコンプリート'
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '検索して選択してください'
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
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

  // プレースホルダーが正しく設定されるかのテスト
  it('sets placeholder correctly', async () => {
    const placeholder = '入力して検索'
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
        placeholder,
      },
    })

    // プレースホルダーが正しく設定されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('placeholder')
    ).toBe(placeholder)
  })

  // アイテムが正しく渡されるかのテスト
  it('passes items correctly to v-autocomplete', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
      },
    })

    // アイテムが正しく渡されているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('items')
    ).toEqual(mockItems)
  })

  // チップモードが正しく設定されるかのテスト
  it('enables chips mode when chips prop is true', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
        chips: true,
      },
    })

    // チップモードが有効になっているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('chips')
    ).toBe(true)
  })

  // 複数選択モードが正しく設定されるかのテスト
  it('enables multiple selection when multiple prop is true', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: [],
        items: mockItems,
        label: 'オートコンプリート',
        multiple: true,
      },
    })

    // 複数選択モードが有効になっているか
    expect(
      wrapper.findComponent({ name: 'v-autocomplete' }).props('multiple')
    ).toBe(true)
  })

  // 値変更時にイベントが発火するかのテスト
  it('emits update:modelValue event when value changes', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
      },
    })

    // 値の変更をシミュレート
    const newValue = '1'
    await wrapper
      .findComponent({ name: 'v-autocomplete' })
      .vm.$emit('update:modelValue', newValue)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([newValue])
  })

  // 複数選択時の値変更テスト
  it('emits update:modelValue event with array when multiple selection changes', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: [],
        items: mockItems,
        label: 'オートコンプリート',
        multiple: true,
      },
    })

    // 複数選択の値の変更をシミュレート
    const newValue = ['1', '2']
    await wrapper
      .findComponent({ name: 'v-autocomplete' })
      .vm.$emit('update:modelValue', newValue)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([newValue])
  })

  // アイテム値とタイトルの設定が正しいかのテスト
  it('sets correct item-value and item-title properties', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        modelValue: '',
        items: mockItems,
        label: 'オートコンプリート',
      },
    })

    const autocomplete = wrapper.findComponent({ name: 'v-autocomplete' })
    expect(autocomplete.props('itemValue')).toBe('value')
    expect(autocomplete.props('itemTitle')).toBe('title')
  })
})
