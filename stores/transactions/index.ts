import type {
  CreditApiResponse,
  DebitApiResponse,
} from '@/components/containers/transactions/types/api'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'
import dayjs from 'dayjs'

export const useTransactionStore = defineStore('transaction', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const credits = ref<CreditApiResponse[]>([])
  const debits = ref<DebitApiResponse[]>([])

  const fetchTransactions = async () => {
    try {
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<CreditApiResponse[]>('/credits', {
          method: 'GET',
          baseURL: BASE_URL,
        }),
        $fetch<DebitApiResponse[]>('/debits', {
          method: 'GET',
          baseURL: BASE_URL,
        }),
      ])
      credits.value = creditsResponse
      debits.value = debitsResponse
    } catch (e) {
      Promise.reject(e)
    }
  }

  const processedTransactions = computed<UiTransactionsTableItem[]>(() => {
    const combined = [
      ...credits.value.map((c) => ({
        type: '入金' as const,
        department: c.department_name,
        project: c.project_name,
        siteId: String(c.site_id),
        orderId: c.order_number,
        constructionName: c.order_name,
        creditSupplierName: c.supplier_name,
        creditOrderNumber: c.order_number,
        creditInvoiceAmountPreTax: String(c.amount_pre_tax),
        creditInvoiceAmountWithTax: String(c.amount_with_tax),
        creditTaxCategory: c.tax_category,
        creditTaxRate: `${c.tax_rate}%`,
        creditInvoiceNumber: c.invoice_number,
        creditInvoiceDate: dayjs(c.invoice_date, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        creditAcceptanceDate: dayjs(c.acceptance_date, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        creditRecordingDate: dayjs(c.recording_date, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        creditExpectedPaymentDate: dayjs(
          c.expected_credit_date,
          'YYYY-MM-DD'
        ).format('YYYY/MM/DD'),
        creditCategoryName: c.category_name,
        creditIsSbRelated: c.is_sb_related ? 'SB関連工事' : '-',
        creditElectronicBill:
          c.electronic_bill_ratio !== undefined
            ? `${c.electronic_bill_ratio * 100}%`
            : '-',
        creditNote: c.remarks,
        creditUpdatedAt: dayjs(c.updated_at, 'YYYY-MM-DD').format('YYYY/MM/DD'),
        paymentSupplierName: '-',
        paymentQualifiedBusinessNumber: '-',
        paymentCategoryName: '-',
        paymentAmountPreTax: '-',
        paymentAmountWithTax: '-',
        paymentTaxCategory: '-',
        paymentTaxRate: '-',
        paymentRecordingDate: '-',
        paymentExpectedDate: '-',
        paymentElectronicBill: '-',
        paymentNote: '-',
        paymentUpdatedAt: '-',
        createdAt: c.created_at, // ソート用のキー
      })),
      ...debits.value.map((d) => ({
        type: '出金' as const,
        department: d.department_name,
        project: d.project_name,
        siteId: String(d.site_id),
        orderId: d.order_number,
        constructionName: d.order_name,
        creditSupplierName: '-',
        creditOrderNumber: '-',
        creditInvoiceAmountPreTax: '-',
        creditInvoiceAmountWithTax: '-',
        creditTaxCategory: '-',
        creditTaxRate: '-',
        creditInvoiceNumber: '-',
        creditInvoiceDate: '-',
        creditAcceptanceDate: '-',
        creditRecordingDate: '-',
        creditExpectedPaymentDate: '-',
        creditCategoryName: '-',
        creditIsSbRelated: '-',
        creditElectronicBill: '-',
        creditNote: '-',
        creditUpdatedAt: '-',
        paymentSupplierName: d.supplier_name,
        paymentQualifiedBusinessNumber: String(d.qualified_business_number),
        paymentCategoryName: d.category_name,
        paymentAmountPreTax: String(d.amount_pre_tax),
        paymentAmountWithTax: String(d.amount_with_tax),
        paymentTaxCategory: d.tax_category,
        paymentTaxRate: `${d.tax_rate}%`,
        paymentRecordingDate: dayjs(d.recording_date, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        paymentExpectedDate: dayjs(d.expected_debit_date, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        paymentElectronicBill:
          d.electronic_bill_ratio !== undefined
            ? `${d.electronic_bill_ratio * 100}%`
            : '-',
        paymentNote: d.remarks,
        paymentUpdatedAt: dayjs(d.updated_at, 'YYYY-MM-DD').format(
          'YYYY/MM/DD'
        ),
        createdAt: d.created_at, // ソート用のキー
      })),
    ]
    // 作成日（降順）でソート
    return combined.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  })

  return {
    credits,
    debits,
    fetchTransactions,
    processedTransactions, // 加工済みデータを公開
  }
})
