<script setup lang="ts">
import { useTransactionsCsvStore } from '@/stores/transactions/csv'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import type { TransactionsTableItem } from '@/components/containers/transactions/types/table'
import { initialCreditFormData } from '@/stores/transactions/credit'

const transactionsCsvStore = useTransactionsCsvStore()
const { items } = storeToRefs(transactionsCsvStore)

const perPage = 5
const loading = ref(false)
const isModalOpen = ref(false)

const isCredit = ref(true)
const creditData = ref<TransactionCreditFormData | null>(null)

// ✅ CsvItem → TransactionsTableItem に変換
const tableItems = computed<TransactionsTableItem[]>(() =>
  items.value.map((row, idx) => ({
    id: String(idx + 1),
    type: '入金',
    departmentId: 0,
    departmentCode: row.department,
    department: row.department,
    projectId: 0,
    project: row.project,
    projectCode: '',
    orderId: 0,
    code: row.construction,
    constructionName: row.construction,
    siteId: row.siteId,
    creditOrderNumber: null,
    creditSupplierId: null,
    creditSupplierName: row.client,
    creditCategoryId: null,
    creditCategoryCode: null,
    creditCategoryName: null,
    creditIsSbRelated: null,
    creditQualifiedBusinessNumber: '',
    creditInvoiceAmountPreTax: null,
    creditInvoiceAmountWithTax:
      parseInt(row.amount.replace(/円/g, '').replace(/,/g, '')) || null,
    creditInterimWipReceivedWithTax: null,
    creditInterimWipReceivedPreTax: null,
    creditInterimCompletedWorkWithTax: null,
    creditInterimCompletedWorkPreTax: null,
    creditCashAmountWithTax: null,
    creditCashAmountPreTax: null,
    creditBillAmountWithTax: null,
    creditBillAmountPreTax: null,
    creditTaxCategory: null,
    creditTaxRate: null,
    creditRecordingDate: null,
    creditInvoiceDate: null,
    creditInvoiceNumber: '',
    creditInvoiceTypeId: null,
    creditBranchCode: '',
    creditAcceptanceDate: null,
    creditExecutedPaymentDate: null,
    creditExpectedPaymentDate: row.scheduledDate,
    creditElectronicBill: null,
    creditBillIssueDate: null,
    creditBillSiteDays: null,
    creditBillDueDate: null,
    creditBillRatio: null,
    creditEmployeeId: null,
    creditEmployeeNumber: null,
    creditLastName: null,
    creditFirstName: null,
    creditEmail: null,
    creditNote: row.note,
    creditUpdatedAt: null,
    paymentOrderNumber: null,
    paymentSupplierName: null,
    paymentSupplierId: null,
    paymentCategoryId: null,
    paymentCategoryCode: null,
    paymentCategoryName: null,
    paymentIsSbRelated: null,
    paymentQualifiedBusinessNumber: null,
    paymentAmountPreTax: null,
    paymentAmountWithTax: null,
    paymentTaxCategory: null,
    paymentTaxRate: null,
    paymentRecordingDate: null,
    paymentInvoiceIssueDate: null,
    paymentInvoiceNumber: null,
    paymentExecutedDate: null,
    paymentExpectedDate: null,
    paymentElectronicBill: null,
    paymentBillIssueDate: null,
    paymentBillSiteDays: null,
    paymentBillDueDate: null,
    paymentBillRatio: null,
    paymentEmployeeId: null,
    paymentEmployeeNumber: null,
    paymentLastName: null,
    paymentFirstName: null,
    paymentEmail: null,
    paymentNote: null,
    paymentUpdatedAt: null,
    createdAt: new Date().toISOString(),
    viewNumber: idx + 1,
  }))
)

// ✅ 行クリックでモーダルにデータを渡す
const onClickRow = (item: TransactionsTableItem) => {
  console.log('クリックされた行:', item)

  creditData.value = {
    ...initialCreditFormData,
    orderNumber: item.code,
    orderId: item.orderId || '',
    orderCode: item.department,
    branchCode: String(item.departmentCode),
    supplierId: item.creditSupplierId?.toString() || '',
    supplierName: item.creditSupplierName || '',
    constructionName: item.constructionName,
    taxCategory: item.creditTaxCategory,
    taxRate: item.creditTaxRate,
    amountPreTax: item.creditInvoiceAmountPreTax,
    amountWithTax: item.creditInvoiceAmountWithTax,
    remarks: item.creditNote || '',
  }

  isModalOpen.value = true
}
</script>

<template>
  <UiTransactionsTable
    :items="tableItems"
    :per-page="perPage"
    :loading="loading"
    @click:row="onClickRow"
  />

  <UiTransactionsCreditCsvModal
    v-if="isCredit"
    v-model:is-open="isModalOpen"
    :open-data="creditData"
    :orders="[]"
    :suppliers="[]"
  />
</template>
