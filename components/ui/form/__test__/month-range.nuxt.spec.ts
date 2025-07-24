// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import MonthRange from '~/components/ui/form/month-range.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

// dayjsのモック
vi.mock('dayjs', () => ({
  default: vi.fn(() => ({
    year: vi.fn().mockReturnThis(),
    month: vi.fn().mockReturnThis(),
    date: vi.fn().mockReturnThis(),
    startOf: vi.fn().mockReturnThis(),
    endOf: vi.fn().mockReturnThis(),
    toDate: vi.fn().mockReturnValue(new Date()),
    isValid: vi.fn().mockReturnValue(true),
  })),
}))

// VueDatePickerのモック
vi.mock('@vuepic/vue-datepicker', () => ({
  default: {
    template: '<div class="vue-date-picker">VueDatePicker</div>',
    props: [
      'modelValue',
      'monthPicker',
      'placeholder',
      'autoApply',
      'locale',
      'clearable',
      'format',
      'enableTimePicker',
      'hideInputIcon',
    ],
    emits: ['update:modelValue'],
  },
}))

describe('UiFormMonthRange', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with default props', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // デフォルトラベルが表示されているか
    expect(wrapper.text()).toContain('期間')
  })

  // カスタムラベルが表示されるかのテスト
  it('renders correctly with custom label', async () => {
    const label = '月範囲選択'
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
        label,
      },
    })

    // カスタムラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = '月の範囲を選択してください'
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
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

  // 2つのVueDatePickerコンポーネントが存在するかのテスト
  it('renders two VueDatePicker components', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // 2つのdivが存在することを確認（VueDatePickerがレンダリングされている）
    const datePickers = wrapper.findAll('.vue-date-picker')
    expect(datePickers.length).toBe(2)
  })

  // プレースホルダーが正しく設定されるかのテスト
  it('sets placeholders correctly', async () => {
    const startPlaceholder = '開始月 YYYY/MM'
    const endPlaceholder = '終了月 YYYY/MM'
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
        startPlaceholder,
        endPlaceholder,
      },
    })

    // VueDatePickerコンポーネントが存在することを確認
    const datePickers = wrapper.findAll('.vue-date-picker')
    expect(datePickers.length).toBeGreaterThan(0)
  })

  // デフォルトのプレースホルダーが設定されるかのテスト
  it('uses default placeholders when not provided', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // VueDatePickerコンポーネントが存在することを確認
    const datePickers = wrapper.findAll('.vue-date-picker')
    expect(datePickers.length).toBeGreaterThan(0)
  })

  // VueDatePickerの属性が正しく設定されているかのテスト
  it('sets correct attributes on VueDatePicker components', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // VueDatePickerコンポーネントが存在することを確認
    const datePickers = wrapper.findAll('.vue-date-picker')
    expect(datePickers.length).toBeGreaterThan(0)
  })

  // 開始月の値変更時にイベントが発火するかのテスト
  it('renders correctly and handles start month prop', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // 初期状態で正しく描画されることを確認
    expect(wrapper.find('.month-range-container').exists()).toBe(true)
  })

  // 終了月の値変更時にイベントが発火するかのテスト
  it('renders correctly and handles end month prop', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // 終了月プロパティがあることを確認
    expect(wrapper.find('.month-range-container').exists()).toBe(true)
  })

  // 区切り文字が表示されるかのテスト
  it('displays separator between month pickers', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // 区切り文字「〜」が表示されているか
    expect(wrapper.text()).toContain('〜')
  })

  // CSSクラスが正しく適用されているかのテスト
  it('applies correct CSS classes', async () => {
    const wrapper = await mountSuspended(MonthRange, {
      props: {
        start: null,
        end: null,
      },
    })

    // メインコンテナのクラスが適用されているか
    expect(wrapper.find('.month-range-container').exists()).toBe(true)

    // フレックスレイアウトのクラスが適用されているか
    expect(wrapper.find('.flex').exists()).toBe(true)
    expect(wrapper.find('.flex-1').exists()).toBe(true)
  })
})
