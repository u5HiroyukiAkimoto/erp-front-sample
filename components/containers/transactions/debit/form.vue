<script setup lang="ts">
import { useValidateDebitForm } from '~/composables/transactions/use-validate-debit-form'
import { useDateUtils } from '~/composables/use-date-utils'
import { useTaxCalculation } from '~/composables/use-tax-calculation'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore
const route = useRoute()

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

type Emit = {
  submit: []
  delete: []
}
const emit = defineEmits<Emit>()

const debitStore = useDebitStore()
const { formData } = storeToRefs(debitStore)
const {
  resetForm,
  updateConstructionName,
  updateTaxCategory,
  updateTaxRate,
  updateExpectedDebitDate,
  updateBillFields,
  updateAmountExTax,
} = debitStore

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

type Order = {
  value: number
  title: string
}
const ordersList = computed<Order[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: `${order.id}: (${order.projectName})`,
  }))
})

const { calculatePaymentDate } = useDateUtils()
const { calculateTaxFromTotal } = useTaxCalculation()

// 税込金額から税抜金額の自動計算
watch(
  [
    () => formData.value.amountIncTax,
    () => formData.value.taxRate,
    () => formData.value.qualifiedBusinessNumber,
  ],
  ([newAmountIncTax, newTaxRate, newQualifiedBusinessNumber]) => {
    // 税込金額が0または未入力の場合はスキップ
    if (!newAmountIncTax || newAmountIncTax === 0) {
      return
    }

    // 税率が設定されていない場合はスキップ
    if (!newTaxRate) {
      return
    }

    // 税込金額から税抜金額を計算
    const result = calculateTaxFromTotal(
      newAmountIncTax,
      newTaxRate,
      !!newQualifiedBusinessNumber
    )

    // 計算結果をフォームデータに反映（小数点第4位まで表示）
    updateAmountExTax(Number(result.preTaxAmount.toFixed(4)))
  },
  { immediate: false }
)

// supplierIdのwatch処理を追加（支払先選択時に支払予定日を自動計算）
watch(
  () => formData.value.supplierId,
  (newSupplierId) => {
    // FIXME: この処理は後でAPIレスポンスから取得するように変更予定
    const supplierNameItems = [
      { value: 1, title: '株式会社サンプル', paymentDay: 25 },
      { value: 2, title: '株式会社テスト', paymentDay: 31 },
    ]

    const selectedSupplier = supplierNameItems.find(
      (supplier) => supplier.value === newSupplierId
    )

    if (!selectedSupplier || !selectedSupplier.paymentDay) return

    // 支払予定日を計算
    const dueDate = calculatePaymentDate(selectedSupplier.paymentDay)
    updateExpectedDebitDate(dueDate)
  }
)

// orderIdのwatch処理を追加
watch(
  () => formData.value.orderId,
  (newOrderId) => {
    const selectedOrder = orders.value.find((order) => order.id === newOrderId)

    if (!selectedOrder) return
    updateConstructionName(selectedOrder.projectName)

    // 以前のorderベースの支払予定日計算は削除
    // 今後はsupplierIdの変更時に計算する
  }
)

// 税率の変更を監視
watch(
  () => formData.value.taxRate,
  (newVal) => {
    if (newVal === 'NON_TAXABLE_0') {
      updateTaxCategory('NON_TAXABLE_0')
    } else {
      updateTaxCategory('TAXABLE_31')
    }
  },
  { immediate: true }
)

// 適格事業者番号の変更を監視
watch(
  () => formData.value.qualifiedBusinessNumber,
  (newVal) => {
    if (newVal) return
    // 8%を選択していたらリセット
    if (formData.value.taxRate === 'STANDARD_8') {
      updateTaxRate(null)
    }
  },
  { immediate: true }
)

// 支払方法の変更を監視
watch(
  () => formData.value.paymentMethod,
  (newVal) => {
    if (newVal === undefined) return

    const newIncludesCash = newVal.includes(CASH_NUM)
    const newIncludesERMC = newVal.includes(ERMC_NUM)
    const newIncludesNotePayment = newVal.includes(NOTE_PAYMENT_NUM)

    // 現金のみ、または現金と何か、の場合、支払予定日をクリアしない
    // それ以外（手形のみ、でんさいのみ）はクリア
    if (
      !(newIncludesCash && newVal.length > 0) &&
      (newIncludesERMC || newIncludesNotePayment) &&
      newVal.length <= 1
    ) {
      updateExpectedDebitDate('')
    }

    // 手形またはでんさいが含まれていない場合、関連フィールドをクリア
    if (!newIncludesNotePayment && !newIncludesERMC) {
      updateBillFields({
        billIssueDate: '',
        siteData: 0,
        billDueDate: '',
        billRatio: 0,
      })
    }
  },
  { deep: true }
)

const { validate } = useValidateDebitForm()

const onSubmit = async () => {
  const errors = validate(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  emit('submit')
}

const onClickToEditPage = () => {
  if (route.params.id && typeof route.params.id === 'string') {
    navigateTo(`/transactions/debit/${route.params.id}/edit`)
  } else {
    showError('編集ページのIDが見つかりません。')
  }
}
const onClickDelete = () => {
  emit('delete')
}
const router = useRouter()
const onCancel = () => {
  router.go(-1)
  resetForm()
}
</script>

<template>
  <UiTransactionsDebitForm
    v-if="isEditable"
    v-model="formData"
    :orders="ordersList"
    @submit="onSubmit"
    @cancel="onCancel"
  />

  <UiTransactionsDebitReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
