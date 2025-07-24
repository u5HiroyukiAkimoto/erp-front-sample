// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DateRange from '~/components/ui/form/date-range.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

// dayjsのモック
vi.mock('dayjs', () => ({
  default: vi.fn(() => ({
    isBefore: vi.fn().mockReturnValue(false),
    isValid: vi.fn().mockReturnValue(true),
  })),
}))

describe('UiFormDateRange', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = '期間選択'
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '期間を選択してください'
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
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
    const placeholder = 'YYYY-MM-DD'
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
        placeholder,
      },
    })

    // 両方の日付入力にプレースホルダーが設定されているか
    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })
    expect(dateInputs.length).toBe(2)
    dateInputs.forEach((input) => {
      expect(input.props('placeholder')).toBe(placeholder)
    })
  })

  // デフォルトのプレースホルダーが設定されるかのテスト
  it('uses default placeholder when not provided', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    // デフォルトのプレースホルダーが設定されているか
    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })
    dateInputs.forEach((input) => {
      expect(input.props('placeholder')).toBe('YYYY/MM/DD')
    })
  })

  // 開始日の値変更時にイベントが発火するかのテスト
  it('emits update:start event when start date changes', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })
    const startDateInput = dateInputs[0]

    // 開始日の変更をシミュレート
    const newStartDate = '2024/05/01'
    await startDateInput.vm.$emit('update:modelValue', newStartDate)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:start')).toBeTruthy()
    expect(wrapper.emitted('update:start')![0]).toEqual([newStartDate])
  })

  // 終了日の値変更時にイベントが発火するかのテスト
  it('emits update:end event when end date changes', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })
    const endDateInput = dateInputs[1]

    // 終了日の変更をシミュレート
    const newEndDate = '2024/05/31'
    await endDateInput.vm.$emit('update:modelValue', newEndDate)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:end')).toBeTruthy()
    expect(wrapper.emitted('update:end')![0]).toEqual([newEndDate])
  })

  // 2つの日付入力フィールドが存在するかのテスト
  it('renders two date input fields', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    // 2つの日付入力フィールドが存在することを確認
    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })
    expect(dateInputs.length).toBe(2)
  })

  // 区切り文字が表示されるかのテスト
  it('displays separator between date inputs', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    // 区切り文字「〜」が表示されているか
    expect(wrapper.text()).toContain('〜')
  })

  // 日付入力フィールドの属性が正しく設定されているかのテスト
  it('sets correct attributes on date input fields', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    const dateInputs = wrapper.findAllComponents({ name: 'v-date-input' })

    dateInputs.forEach((input) => {
      expect(input.props('bgColor')).toBe('white')
      expect(input.props('color')).toBe('primaryDark')
      expect(input.props('variant')).toBe('outlined')
      expect(input.props('density')).toBe('compact')
      expect(input.props('prependIcon')).toBe('')
    })
  })

  // 終了日のエラーメニューが正しく設定されているかのテスト
  it('sets up error menu for end date validation', async () => {
    const wrapper = await mountSuspended(DateRange, {
      props: {
        start: null,
        end: null,
        label: '期間選択',
      },
    })

    // v-menuコンポーネントが存在することを確認
    const menu = wrapper.findComponent({ name: 'v-menu' })
    expect(menu.exists()).toBe(true)

    // メニューの基本属性が正しく設定されているか
    expect(menu.props('location')).toBe('bottom start')
    expect(menu.props('scrim')).toBe(false)
    expect(menu.props('persistent')).toBe(false)
  })
})
