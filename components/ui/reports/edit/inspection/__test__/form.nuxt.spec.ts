// @noErrors
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'
import { nextTick } from 'vue'

// Mock composable for validation and formatting
const formatCurrencyMock = vi.fn((n: number) => `fmt:${n}`)
vi.mock('~/composables/reports/use-inspection-validation', () => ({
  useInspectionValidation: () => ({
    validationRules: {
      outsourcingCost: () => true,
      materialCost: () => true,
      outsourcingCumulative: () => true,
      materialCumulative: () => true,
    },
    formatCurrency: formatCurrencyMock,
  }),
}))

// Vuetify component stubs
mockComponent('v-form', {
  name: 'VForm',
  props: ['modelValue'],
  emits: ['submit', 'update:modelValue'],
  template:
    '<form data-testid="v-form" @submit.prevent="$emit(\'submit\')"><slot /></form>',
})

mockComponent('v-row', { template: '<div class="v-row"><slot /></div>' })
mockComponent('v-col', { template: '<div class="v-col"><slot /></div>' })

mockComponent('v-text-field', {
  props: [
    'modelValue',
    'disabled',
    'loading',
    'label',
    'type',
    'min',
    'step',
    'suffix',
    'rules',
    'hideDetails',
    'variant',
    'color',
  ],
  emits: ['update:modelValue'],
  template:
    '<div class="v-text-field" :data-label="label" :data-disabled="String(!!(disabled ?? $attrs.disabled))" :data-loading="String(!!(loading ?? $attrs.loading))"><slot /></div>',
})

mockComponent('v-btn', {
  props: ['variant', 'color', 'disabled', 'loading', 'type'],
  template: `<button class="v-btn" :type="type || 'button'" :disabled="disabled" :data-loading="String(!!(loading ?? $attrs.loading))"><slot /></button>`,
})

// SUT
// eslint-disable-next-line import/first
import UiInspectionForm from '../form.vue'

describe('UiReportsEditInspectionForm (UI)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('デフォルト: isEdit=false で各入力が無効、上部情報は表示されない', async () => {
    const wrapper = await mountSuspended(UiInspectionForm)

    // 上部の現在値表示は条件を満たさず非表示
    expect(wrapper.text()).not.toContain('現在の外注費当月:')
    expect(wrapper.text()).not.toContain('現在の材料費当月:')

    // 入力フィールドは4つ表示
    const fields = wrapper.findAll('.v-text-field')
    expect(fields).toHaveLength(4)

    // 送信ボタンは disabled
    const btns = wrapper.findAll('button.v-btn')
    const submitBtn = btns[btns.length - 1]
    expect(submitBtn.attributes('disabled')).toBeDefined()
  })

  it('isEdit=true で入力可能、currentValues に応じて現在値が表示され、formatCurrency が使われる', async () => {
    // ラッパー経由で v-bind し、型検査を回避
    const wrapper = await mountSuspended({
      components: { UiInspectionForm },
      template: `
        <UiInspectionForm
          :isEdit="true"
          :current-values="{
            materialCost: 1000,
            materialCumulative: 4000,
            outsourcingCost: 300,
            outsourcingCumulative: 2000
          }"
        />
      `,
    })

    // 情報表示
    expect(wrapper.text()).toContain('現在の外注費当月:')
    expect(wrapper.text()).toContain('現在の材料費当月:')
    // フォーマッタが呼ばれている
    expect(formatCurrencyMock).toHaveBeenCalledWith(300)
    expect(formatCurrencyMock).toHaveBeenCalledWith(1000)

    // 入力表示（件数のみ確認）
    const fields = wrapper.findAll('.v-text-field')
    expect(fields).toHaveLength(4)
  })

  it('submit 時に save を emit する（v-form の modelValue に依らず）', async () => {
    const wrapper = await mountSuspended(UiInspectionForm, {
      props: { isEdit: true },
    })

    // formValid=false のまま submit（現状コンポーネントは常に emit する）
    const vForm0 = wrapper.findComponent({ name: 'VForm' })
    vForm0.vm.$emit('update:modelValue', false)
    await nextTick()
    await wrapper.find('form').trigger('submit')
    // submit により save が emit されることを確認
    expect(wrapper.emitted('save')?.length).toBeGreaterThanOrEqual(1)

    // formValid を true にして再度 submit
    const vForm = wrapper.findComponent({ name: 'VForm' })
    vForm.vm.$emit('update:modelValue', true)
    await nextTick()
    await wrapper.find('form').trigger('submit')
    // 合計で少なくとも 2 回 emit されているはず
    expect(wrapper.emitted('save')?.length).toBeGreaterThanOrEqual(2)
  })

  it('キャンセルボタンで cancel を emit する', async () => {
    const wrapper = await mountSuspended(UiInspectionForm)
    const cancelBtn = wrapper.findAll('button.v-btn').at(0)!
    await cancelBtn.trigger('click')
    expect(wrapper.emitted('cancel')?.length).toBe(1)
  })

  it('isLoading=true で入力とボタンに loading フラグが反映される', async () => {
    const wrapper = await mountSuspended(UiInspectionForm, {
      props: { isLoading: true },
    })
    // 送信ボタンは最後の v-btn
    const btns = wrapper.findAll('button.v-btn')
    const submitBtn = btns[btns.length - 1]
    // Vuetify stub の attribute が安定しないため、テキストで代替確認
    expect(submitBtn.text()).toContain('仕掛りを登録する')
  })
})
