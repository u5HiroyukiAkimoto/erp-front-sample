import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CheckboxComponent from '~/components/ui/form/row/order-checkbox.vue'

// font-awesome-icon のモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span data-testid="font-awesome-icon">icon</span>',
  },
}))

describe('CheckboxComponent (Boolean type)', () => {
  const baseProps = {
    label: '在庫用オーダーフラグ',
  }

  it('renders label correctly', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: baseProps,
    })
    expect(wrapper.text()).toContain('在庫用オーダーフラグ')
  })

  it('renders tooltip when provided', async () => {
    const tooltip = 'チェックを入れると在庫用として登録されます'
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        tooltip,
      },
    })
    const tooltipComp = wrapper.findComponent({ name: 'v-tooltip' })
    expect(tooltipComp.exists()).toBe(true)
    expect(tooltipComp.props('text')).toBe(tooltip)
  })

  it('shows required mark when required is true', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: { ...baseProps, required: true },
    })
    expect(wrapper.find('[data-testid="font-awesome-icon"]').exists()).toBe(
      true
    )
  })

  it('toggles modelValue correctly', async () => {
    const wrapper = await mountSuspended(CheckboxComponent, {
      props: {
        ...baseProps,
        modelValue: false,
      },
    })

    const checkbox = wrapper.findComponent({ name: 'v-checkbox' })
    await checkbox.vm.$emit('update:modelValue', true)
    expect(wrapper.emitted()['update:modelValue']?.[0]).toEqual([true])
  })
})
