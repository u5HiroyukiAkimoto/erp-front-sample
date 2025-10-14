<script setup lang="ts">
import { useValidateDebitForm } from '~/composables/transactions/use-validate-debit-form'
import { useTaxCalculation } from '~/composables/transactions/use-tax-calculation'
// 支払方法はAPI側で廃止されたため、関連定数は使用しません
import type {
  OrderOption,
  SupplierOption,
} from '@/components/containers/transactions/types'

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore
const route = useRoute()

type Props = {
  isEditable: boolean
}
const props = defineProps<Props>()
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
  updateQualifiedBusinessNumber,
  updateAmountWithTax,
  updateAmountPreTax,
} = debitStore

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

const ordersList = computed<OrderOption[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: order.code,
  }))
})

const supplierStore = useSupplierStore()
const { suppliers } = storeToRefs(supplierStore)

const suppliersList = computed<SupplierOption[]>(() => {
  return suppliers.value.map((supplier) => ({
    value: supplier.id,
    title: supplier.name,
  }))
})

const { calculatePaymentDate } = useDateUtils()
const { calculateTaxFromTotal } = useTaxCalculation()

// orderIdのwatch処理を追加
watch(
  () => formData.value.orderId,
  (newOrderId) => {
    const selectedOrder = orders.value.find((order) => order.id === newOrderId)

    if (!selectedOrder) return
    updateConstructionName(selectedOrder.name)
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
  }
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
  }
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

// ユーザーが税込金額を入力したときの処理
const handleUserInputAmountPreTax = () => {
  const amountPreTax = formData.value.amountPreTax
  const taxRate = formData.value.taxRate
  const qualifiedBusinessNumber = formData.value.qualifiedBusinessNumber

  // 税別金額が0または未入力の場合はスキップ
  if (!amountPreTax || amountPreTax === 0) return
  // 税率が設定されていない場合はスキップ
  if (!taxRate) return
  // 適格事業者番号が未入力の場合はスキップ
  if (!qualifiedBusinessNumber) return

  // 税別金額から税込金額を計算
  const result = calculateTaxFromTotal(
    amountPreTax,
    taxRate,
    !!qualifiedBusinessNumber
  )

  // 計算結果をフォームデータに反映（小数点第4位まで表示）
  if (result && typeof result.withTaxAmount === 'number') {
    updateAmountWithTax(Number(result.withTaxAmount.toFixed(4)))
  }
}

// 税率変更時の処理
const handleTaxRateChange = () => {
  updateAmountWithTax(0)
  updateAmountPreTax(0)
}

// 適格事業者番号変更時の処理
const handleQualifiedBusinessNumberChange = () => {
  updateAmountWithTax(0)
  updateAmountPreTax(0)
}

// 支払先変更時の処理
const handleSupplierChange = () => {
  const selectedSupplier = suppliers.value.find(
    (supplier) => supplier.id === formData.value.supplierId
  )

  if (!selectedSupplier) return

  // 支払予定日を計算（monthlyDebitDayがある場合のみ）
  if (selectedSupplier.monthlyDebitDay) {
    const dueDate = calculatePaymentDate(selectedSupplier.monthlyDebitDay)
    updateExpectedDebitDate(dueDate)
  }

  // 適格事業者番号が設定されている場合、適格事業者番号をセットし、請求金額リセット
  if (selectedSupplier.qualifiedBusinessNumber) {
    updateQualifiedBusinessNumber(selectedSupplier.qualifiedBusinessNumber)
    updateAmountWithTax(0)
    updateAmountPreTax(0)
  }
}
</script>

<template>
  <UiTransactionsDebitForm
    v-if="isEditable"
    v-model="formData"
    :orders="ordersList"
    :suppliers="suppliersList"
    @submit="onSubmit"
    @cancel="onCancel"
    @update-amount-pre-tax="handleUserInputAmountPreTax"
    @tax-rate-changed="handleTaxRateChange"
    @qualified-business-number-changed="handleQualifiedBusinessNumberChange"
    @supplier-changed="handleSupplierChange"
  />

  <UiTransactionsDebitReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
