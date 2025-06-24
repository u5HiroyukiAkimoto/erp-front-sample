// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DateComponent from '~/components/ui/form/date.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormDate', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = '日付'
    const wrapper = await mountSuspended(DateComponent, {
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
    const tooltip = '日付を選択してください'
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        modelValue: '',
        label: '日付',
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
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        modelValue: '',
        label: '日付',
        placeholder,
      },
    })

    // プレースホルダーが正しく設定されているか
    expect(
      wrapper.findComponent({ name: 'v-date-input' }).props('placeholder')
    ).toBe(placeholder)
  })

  // デフォルトのプレースホルダーが設定されるかのテスト
  it('uses default placeholder when not provided', async () => {
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        modelValue: '',
        label: '日付',
      },
    })

    // デフォルトのプレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-date-input' }).props('placeholder')
    ).toBe('YYYY/MM/DD')
  })

  // 値変更時にイベントが発火するかのテスト
  it('emits update:modelValue event when date changes', async () => {
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        modelValue: '',
        label: '日付',
      },
    })

    // 日付選択コンポーネント内で値の変更イベントをシミュレート
    const newDate = '2024/05/21'
    await wrapper
      .findComponent({ name: 'v-date-input' })
      .vm.$emit('update:modelValue', newDate)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([newDate])
  })

  // モデル値が正しく反映されるかのテスト
  it('passes modelValue to v-date-input', async () => {
    const dateValue = '2024/05/21'
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        modelValue: dateValue,
        label: '日付',
      },
    })

    // モデル値が正しく渡されているか
    expect(
      wrapper.findComponent({ name: 'v-date-input' }).props('modelValue')
    ).toBe(dateValue)
  })
})
