// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DateComponent from '~/components/ui/form/row/date.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowDate', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = '日付ラベル'
    const wrapper = await mountSuspended(DateComponent, {
      props: {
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
    const wrapper = await mountSuspended(DateComponent, {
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
    const placeholder = '2025/05/27'
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-date-input' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValue = '2025-05-27'
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        label: 'ラベル',
        modelValue: initialValue,
      },
    })

    // モデル値が正しく設定されているか確認
    expect(
      wrapper.findComponent({ name: 'v-date-input' }).props('modelValue')
    ).toBe(initialValue)
  })

  // DateInputコンポーネントが正しく存在するかテスト
  it('renders v-date-input component', async () => {
    const wrapper = await mountSuspended(DateComponent, {
      props: {
        label: 'ラベル',
      },
    })

    // v-date-inputコンポーネントが存在するか確認
    expect(wrapper.findComponent({ name: 'v-date-input' }).exists()).toBe(true)
  })
})
