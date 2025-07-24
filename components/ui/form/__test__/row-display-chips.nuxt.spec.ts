// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import RowDisplayChips from '~/components/ui/form/row-display-chips.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowDisplayChips', () => {
  const mockChips = [
    { id: 1, name: 'チップ1' },
    { id: 2, name: 'チップ2' },
    { id: 3, name: 'チップ3' },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label and chips', async () => {
    const label = 'テストラベル'
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label,
        chips: mockChips,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'これはツールチップです'
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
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

  // チップが正しく表示されるかのテスト
  it('displays chips correctly', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
      },
    })

    // v-chipコンポーネントが正しい数だけ存在するか
    const chips = wrapper.findAllComponents({ name: 'v-chip' })
    expect(chips.length).toBe(mockChips.length)

    // 各チップの内容が正しく表示されているか
    mockChips.forEach((chip, index) => {
      expect(chips[index].text()).toContain(chip.name)
    })
  })

  // チップの属性が正しく設定されているかのテスト
  it('sets correct attributes on chips', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
      },
    })

    const chips = wrapper.findAllComponents({ name: 'v-chip' })

    chips.forEach((chip) => {
      expect(chip.props('color')).toBe('primaryDark')
      expect(chip.props('variant')).toBe('outlined')
      expect(chip.props('size')).toBe('small')
    })
  })

  // 空のチップ配列の場合の表示テスト
  it('displays empty text when no chips are provided', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: [],
      },
    })

    // デフォルトの空テキストが表示されているか
    expect(wrapper.text()).toContain('未設定')

    // チップが表示されていないか
    const chips = wrapper.findAllComponents({ name: 'v-chip' })
    expect(chips.length).toBe(0)
  })

  // カスタム空テキストが表示されるかのテスト
  it('displays custom empty text when provided', async () => {
    const emptyText = 'データがありません'
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: [],
        emptyText,
      },
    })

    // カスタム空テキストが表示されているか
    expect(wrapper.text()).toContain(emptyText)
  })

  // グリッドレイアウトが正しく設定されているかのテスト
  it('applies correct grid layout classes', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
      },
    })

    // グリッドクラスが適用されているか
    expect(wrapper.find('.grid').exists()).toBe(true)
    expect(wrapper.find('.grid-cols-3').exists()).toBe(true)
    expect(wrapper.find('.col-span-2').exists()).toBe(true)
  })

  // 背景色が正しく設定されているかのテスト
  it('applies correct background color to label section', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
      },
    })

    // ラベル部分の背景色クラスが適用されているか
    expect(wrapper.find('.bg-gray-200').exists()).toBe(true)
  })

  // テキスト色が正しく設定されているかのテスト
  it('applies correct text colors', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: [],
      },
    })

    // テキスト色クラスが適用されているか
    expect(wrapper.find('.text-gray-700').exists()).toBe(true)
    expect(wrapper.find('.text-gray-500').exists()).toBe(true)
  })

  // フレックスボックスレイアウトが正しく設定されているかのテスト
  it('applies correct flexbox layout for chips', async () => {
    const wrapper = await mountSuspended(RowDisplayChips, {
      props: {
        label: 'ラベル',
        chips: mockChips,
      },
    })

    // フレックスボックスクラスが適用されているか
    expect(wrapper.find('.flex.flex-wrap').exists()).toBe(true)
    expect(wrapper.find('.gap-2').exists()).toBe(true)
  })
})
