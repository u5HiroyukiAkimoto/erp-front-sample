// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import RadioComponent from '~/components/ui/form/row/radio.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowRadio', () => {
  const defaultOptions = [
    { label: 'オプション1', value: 'option1' },
    { label: 'オプション2', value: 'option2' },
    { label: 'オプション3', value: 'option3' },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'ラジオボタンラベル'
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label,
        options: defaultOptions,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'オプションを選択してください'
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        tooltip,
        options: defaultOptions,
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
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        required: true,
        options: defaultOptions,
      },
    })

    // アスタリスクアイコンが表示されているか
    expect(
      wrapper
        .find('[data-testid="font-awesome-icon"][icon="fas,asterisk"]')
        .exists()
    ).toBe(true)
  })

  // オプションが正しく表示されるかのテスト
  it('renders radio options correctly', async () => {
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
    })

    // すべてのラジオオプションが表示されているか
    const radios = wrapper.findAllComponents({ name: 'v-radio' })
    expect(radios.length).toBe(defaultOptions.length)

    // 各ラジオボタンの値とラベルが正しいか
    for (let i = 0; i < defaultOptions.length; i++) {
      expect(radios[i].props('label')).toBe(defaultOptions[i].label)
      expect(radios[i].props('value')).toBe(defaultOptions[i].value)
    }
  })

  // 縦並びにできるかのテスト
  it('sets column layout when column prop is true', async () => {
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
        column: true,
      },
    })

    // inline属性がfalseに設定されているか
    expect(
      wrapper.findComponent({ name: 'v-radio-group' }).props('inline')
    ).toBe(false)
  })

  // 横並びがデフォルトかのテスト
  it('sets inline layout by default', async () => {
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
    })

    // inline属性がtrueに設定されているか
    expect(
      wrapper.findComponent({ name: 'v-radio-group' }).props('inline')
    ).toBe(true)
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const wrapper = await mountSuspended(RadioComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
    })

    // 値を設定
    await wrapper.vm.$nextTick()
    await wrapper.setProps({ modelValue: 'option2' })

    // モデル値が更新されているか確認
    expect(
      wrapper.findComponent({ name: 'v-radio-group' }).props('modelValue')
    ).toBe('option2')
  })
})
