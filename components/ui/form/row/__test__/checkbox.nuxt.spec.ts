// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CheckboxComponent from '~/components/ui/form/row/checkbox.vue'

// font-awesome-icon のモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('CheckboxComponent', () => {
  const baseProps = {
    label: '選択項目',
    options: [
      { value: 1, label: '項目A', active: true },
      { value: 2, label: '項目B', active: false },
      { value: 3, label: '項目C', active: true },
    ] as const,
  }

  it('renders correctly with label', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: baseProps,
    })
    expect(wrapper.text()).toContain(baseProps.label)
  })

  it('renders tooltip when provided', async () => {
    const tooltip = '複数選択できます'
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        tooltip,
      },
    })
    // tooltip コンポーネントがあること
    expect(wrapper.findComponent({ name: 'v-tooltip' }).exists()).toBe(true)
    // props に渡ったテキストが反映されていること
    expect(wrapper.findComponent({ name: 'v-tooltip' }).props('text')).toBe(
      tooltip
    )
  })

  it('shows required mark when required prop is true', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        required: true,
      },
    })
    // アスタリスクアイコンが表示されている
    expect(
      wrapper
        .find('[data-testid="font-awesome-icon"][icon="fas,asterisk"]')
        .exists()
    ).toBe(true)
  })

  it('renders one v-checkbox-btn per option', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: baseProps,
    })
    const checks = wrapper.findAllComponents({ name: 'v-checkbox-btn' })
    expect(checks).toHaveLength(baseProps.options.length)
  })

  it('disables checkbox when option.active is false', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: baseProps,
    })
    const buttons = wrapper.findAllComponents({ name: 'v-checkbox-btn' })
    // 2番目のオプションは active=false なので disabled
    expect(buttons[1].props('disabled')).toBe(true)
    // そのラベルは line-through クラスになっている
    expect(buttons[1].html()).toContain('line-through')
  })

  it('supports two-way binding with modelValue', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        modelValue: [] as number[],
      },
    })
    const buttons = wrapper.findAllComponents({ name: 'v-checkbox-btn' })

    // 1番目をクリックして選択
    await buttons[0].vm.$emit('update:modelValue', ['A'])
    // emit された値が親に反映される
    expect(wrapper.emitted()['update:modelValue']?.[0]).toEqual([['A']])
  })

  it('renders non-editable view when isEditable is false', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        modelValue: [2],
        isEditable: false,
      },
    })
    // チェックボックスは表示されず、選択済みの値がテキストとして表示される
    expect(wrapper.findComponent({ name: 'v-checkbox-btn' }).exists()).toBe(
      false
    )
    expect(wrapper.text()).toContain('選択項目2')
  })
})
