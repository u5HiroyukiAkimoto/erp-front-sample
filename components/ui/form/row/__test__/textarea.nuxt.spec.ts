// @noErrors
import { it, expect, describe, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TextArea from '~/components/ui/form/row/textarea.vue'

// font-awesome-iconのモック
vi.mock('font-awesome-icon', () => ({
  default: {
    template: '<span>icon</span>',
  },
}))

describe('UiFormRowTextarea', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with label', async () => {
    const label = 'テキストエリアラベル'
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label,
      },
    })

    // ラベルが正しく表示されているか
    expect(wrapper.text()).toContain(label)
  })

  // ツールチップが表示されるかのテスト
  it('renders tooltip when provided', async () => {
    const tooltip = 'テキストエリアのツールチップ'
    const wrapper = await mountSuspended(TextArea, {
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
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        required: true,
      },
    })

    // アスタリスクアイコンが表示されているか
    expect(wrapper.find('[icon="fas,asterisk"]').exists()).toBe(true)
  })

  // プレースホルダーが正しく設定されるかのテスト
  it('sets placeholder correctly', async () => {
    const placeholder = 'ここにテキストを入力'
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        placeholder,
      },
    })

    // プレースホルダーが設定されているか
    expect(
      wrapper.findComponent({ name: 'v-textarea' }).props('placeholder')
    ).toBe(placeholder)
  })

  // 行数が正しく設定されるかのテスト
  it('sets rows correctly', async () => {
    const rows = 5
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
        rows,
      },
    })

    // 行数が設定されているか
    expect(wrapper.findComponent({ name: 'v-textarea' }).props('rows')).toBe(
      rows
    )
  })

  // 双方向バインディングのテスト
  it('supports two-way binding with modelValue', async () => {
    const wrapper = await mountSuspended(TextArea, {
      props: {
        label: 'ラベル',
      },
    })

    // 入力値を設定
    await wrapper
      .findComponent({ name: 'v-textarea' })
      .setValue('テスト内容\n複数行')

    // モデル値が更新されているか
    expect(wrapper.vm.modelValue).toBe('テスト内容\n複数行')
  })
})
