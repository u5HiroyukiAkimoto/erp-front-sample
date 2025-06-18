<script setup lang="ts">
import { useValidateCreditForm } from '~/composables/transactions/use-validate-credit-form'
import { useBusinessDays } from '~/composables/use-business-days'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = toRefs(props)

type Emit = {
  submit: []
  delete: []
}
const emit = defineEmits<Emit>()

const creditStore = useCreditStore()
const { formData } = storeToRefs(creditStore)
const {
  updateConstructionName,
  updateTaxCategory,
  updateTaxRate,
  updateExpectedCreditDate,
  updateBillFields,
  resetForm,
} = creditStore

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

const { calculatePaymentDueDate } = useBusinessDays()

// supplierIdのwatch処理を追加（顧客選択時に支払予定日を自動計算）
watch(
  () => formData.value.supplierId,
  (newSupplierId) => {
    // UIレイヤーのsupplierNameItemsから支払日情報を取得
    // この処理は後でAPIレスポンスから取得するように変更予定
    const supplierNameItems = [
      { value: 1, title: '株式会社サンプル', paymentDay: 25 },
      { value: 2, title: '株式会社テスト', paymentDay: 31 },
    ]

    const selectedSupplier = supplierNameItems.find(
      (supplier) => supplier.value === newSupplierId
    )

    if (!selectedSupplier || !selectedSupplier.paymentDay) return

    // 支払予定日の自動計算
    const currentDate = new Date()
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()

    let paymentDate: Date

    // 末日払いの場合（31日指定など）
    if (selectedSupplier.paymentDay >= 28) {
      // 当月の最終日を取得
      const lastDayOfCurrentMonth = new Date(
        currentYear,
        currentMonth + 1,
        0
      ).getDate()
      const paymentDay = Math.min(
        selectedSupplier.paymentDay,
        lastDayOfCurrentMonth
      )
      paymentDate = new Date(currentYear, currentMonth, paymentDay)

      // 支払日が過去の場合は来月にする
      if (paymentDate <= currentDate) {
        const lastDayOfNextMonth = new Date(
          currentYear,
          currentMonth + 2,
          0
        ).getDate()
        const nextPaymentDay = Math.min(
          selectedSupplier.paymentDay,
          lastDayOfNextMonth
        )
        paymentDate = new Date(currentYear, currentMonth + 1, nextPaymentDay)
      }
    } else {
      // 通常の日付の場合
      paymentDate = new Date(
        currentYear,
        currentMonth,
        selectedSupplier.paymentDay
      )

      // 支払日が過去の場合は来月にする
      if (paymentDate <= currentDate) {
        paymentDate = new Date(
          currentYear,
          currentMonth + 1,
          selectedSupplier.paymentDay
        )
      }
    }

    // 支払予定日を計算（休日の場合は前営業日）
    const dueDate = calculatePaymentDueDate(paymentDate)
    updateExpectedCreditDate(dueDate)
  }
)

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

// 入金方法の変更を監視
watch(
  () => formData.value.paymentMethod,
  (newVal) => {
    if (newVal === undefined) return

    const newIncludesCash = newVal.includes(CASH_NUM)
    const newIncludesERMC = newVal.includes(ERMC_NUM)
    const newIncludesNotePayment = newVal.includes(NOTE_PAYMENT_NUM)

    // 現金のみ、または現金と何か、の場合、入金予定日をクリアしない
    // それ以外（手形のみ、でんさいのみ）はクリア
    if (
      !(newIncludesCash && newVal.length > 0) &&
      (newIncludesERMC || newIncludesNotePayment) &&
      newVal.length <= 1
    ) {
      updateExpectedCreditDate('')
    }

    // 手形またはでんさいが含まれていない場合、関連フィールドをクリア
    if (!newIncludesNotePayment && !newIncludesERMC) {
      updateBillFields({
        billIssueDate: '-',
        siteData: 0,
        billDueDate: '-',
        billRatio: 0,
      })
    }
  },
  { deep: true }
)

const { showError } = useSnackbarStore()

const { validate } = useValidateCreditForm()

const onSubmit = async () => {
  const errors = validate(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  emit('submit')
}

const route = useRoute()
const onClickToEditPage = () => {
  navigateTo(`/transactions/credit/${route.params.id}/edit`)
  resetForm()
}
const onClickDelete = () => {
  emit('delete')
  resetForm()
}
const router = useRouter()
const onCancel = () => {
  router.go(-1)
  resetForm()
}
</script>

<template>
  <UiTransactionsCreditForm
    v-if="isEditable"
    v-model="formData"
    :orders="ordersList"
    @submit="onSubmit"
    @cancel="onCancel"
  />

  <UiTransactionsCreditReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
