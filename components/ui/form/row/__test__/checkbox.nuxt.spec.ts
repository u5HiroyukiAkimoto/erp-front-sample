// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CheckboxComponent from '~/components/ui/form/row/checkbox.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowCheckbox', () => {
  const defaultOptions = [
    { label: 'オプション1', value: 'option1' },
    { label: 'オプション2', value: 'option2' },
    { label: 'オプション3', value: 'option3' },
  ]

  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'チェックボックスラベル'
    const wrapper = await mountSuspended(CheckboxComponent, {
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
    const tooltip = '複数選択可能です'
    const wrapper = await mountSuspended(CheckboxComponent, {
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
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        label: 'ラベル',
        required: true,
        options: defaultOptions,
      },
    })

    // アスタリスクアイコンが表示されているか
    expect(wrapper.find('[icon="fas,asterisk"]').exists()).toBe(true)
  })

  // オプションが正しく表示されるかのテスト
  it('renders checkbox options correctly', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
    })

    // すべてのチェックボックスオプションが表示されているか
    const checkboxes = wrapper.findAllComponents({ name: 'v-checkbox-btn' })
    expect(checkboxes.length).toBe(defaultOptions.length)

    // 各チェックボックスの値とラベルが正しいか
    for (let i = 0; i < defaultOptions.length; i++) {
      expect(checkboxes[i].props('label')).toBe(defaultOptions[i].label)
      expect(checkboxes[i].props('value')).toBe(defaultOptions[i].value)
    }
  })

  // スロットのテスト
  it('renders default slot content', async () => {
    const slotContent = 'スロットテスト'
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
      slots: {
        default: `<div class="test-slot">${slotContent}</div>`,
      },
    })

    // スロットの内容が表示されているか
    expect(wrapper.find('.test-slot').exists()).toBe(true)
    expect(wrapper.find('.test-slot').text()).toBe(slotContent)
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const initialValues = ['option1', 'option3']
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        label: 'ラベル',
        options: defaultOptions,
      },
    })

    // 値を設定
    await wrapper.setProps({ modelValue: initialValues })
    await wrapper.vm.$nextTick()

    // 選択された値が正しく設定されているか
    const checkboxes = wrapper.findAllComponents({ name: 'v-checkbox-btn' })
    for (const checkbox of checkboxes) {
      if (initialValues.includes(checkbox.props('value'))) {
        expect(checkbox.props('modelValue')).toContain(checkbox.props('value'))
      }
    }
  })
})
