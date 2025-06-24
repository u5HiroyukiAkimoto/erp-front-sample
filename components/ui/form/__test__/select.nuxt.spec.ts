// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Select from '~/components/ui/form/select.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormSelect', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'テストラベル'
    const wrapper = await mountSuspended(Select, {
      props: {
        modelValue: '',
        items: [
          { label: '選択肢1', value: '1' },
          { label: '選択肢2', value: '2' },
        ],
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'テストツールチップ'
    const wrapper = await mountSuspended(Select, {
      props: {
        modelValue: '',
        items: [
          { label: '選択肢1', value: '1' },
          { label: '選択肢2', value: '2' },
        ],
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

  // 選択肢が正しく表示されるかのテスト
  it('renders provided items', async () => {
    const items = [
      { label: '選択肢1', value: '1' },
      { label: '選択肢2', value: '2' },
      { label: '選択肢3', value: '3' },
    ]
    const wrapper = await mountSuspended(Select, {
      props: {
        modelValue: '',
        items,
        label: 'ラベル',
      },
    })

    // v-selectにitemsが正しく渡されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('items')).toEqual(
      items
    )
  })

  // オブジェクト配列の選択肢が正しく表示されるかのテスト
  it('handles object items correctly', async () => {
    const items = [
      { label: '選択肢1', value: 'value1' },
      { label: '選択肢2', value: 'value2' },
    ]
    const wrapper = await mountSuspended(Select, {
      props: {
        modelValue: '',
        items,
        label: 'ラベル',
      },
    })

    // v-selectにitemsが正しく渡されているか
    expect(wrapper.findComponent({ name: 'v-select' }).props('items')).toEqual(
      items
    )
  })

  // 値変更時にイベントが発火するかのテスト
  it('emits update:modelValue event when value changes', async () => {
    const wrapper = await mountSuspended(Select, {
      props: {
        modelValue: '',
        items: [
          { label: '選択肢1', value: '1' },
          { label: '選択肢2', value: '2' },
        ],
        label: 'ラベル',
      },
    })

    // v-select内で値の変更イベントをシミュレート
    await wrapper
      .findComponent({ name: 'v-select' })
      .vm.$emit('update:modelValue', '1')

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['1'])
  })
})
