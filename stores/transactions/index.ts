import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  CreditApiResponse,
  DebitApiResponse,
} from '~/stores/transactions/types/api'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'
import type {
  Tabs,
  SearchConditions,
} from '@/components/containers/transactions/types/search'

export const useTransactionStore = defineStore('transaction', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const credits = ref<CreditApiResponse[]>([])
  const debits = ref<DebitApiResponse[]>([])

  const fetchTransactionsData = async (query?: LocationQuery) => {
    try {
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<CreditApiResponse[]>('/credits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
        $fetch<DebitApiResponse[]>('/debits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
      ])
      credits.value = creditsResponse
      debits.value = debitsResponse
    } catch (e) {
      Promise.reject(e)
    }
  }

  const fetchCredits = async (query?: LocationQuery) => {
    credits.value = await $fetch<CreditApiResponse[]>('/credits', {
      method: 'GET',
      baseURL: BASE_URL,
      params: query,
    })
  }

  const fetchDebits = async (query?: LocationQuery) => {
    debits.value = await $fetch<DebitApiResponse[]>('/debits', {
      method: 'GET',
      baseURL: BASE_URL,
      params: query,
    })
  }

  const fetchTransactions = async (query: LocationQuery, tab: Tabs) => {
    try {
      // query オブジェクトから 'tab' プロパティを除外
      const restQuery = Object.fromEntries(
        Object.entries(query).filter(([key]) => key !== 'tab')
      )

      if (tab === 'credit') {
        await fetchCredits(restQuery)
        debits.value = []
      } else if (tab === 'debits') {
        await fetchDebits(restQuery)
        credits.value = []
      } else {
        await fetchTransactionsData(restQuery)
      }
    } catch (e) {
      Promise.reject(e)
    }
  }

  const fetchTransactionsForParams = async (
    params: SearchConditions
  ): Promise<void> => {
    try {
      const query: LocationQuery = {
        departmentId: params.department,
        projectId: params.projectName, // FIXME: プロパティ名をAPIのパラメータベースに統一する
        siteId: params.siteId,
        orderId: params.orderId,
        supplierId: params.customerName, // FIXME: プロパティ名をAPIのパラメータベースに統一する
        categoryId: params.categoryName, // FIXME: プロパティ名をAPIのパラメータベースに統一する
      }

      await fetchTransactions(query, params.tab)
    } catch (e) {
      Promise.reject(e)
    }
  }

  const processedTransactions = computed<UiTransactionsTableItem[]>(() => {
    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return '-'

      const d = dayjs(dateString, 'YYYY-MM-DD')
      if (!d.isValid()) return '-'

      return d.format('YYYY/MM/DD')
    }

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
        creditTaxRate: c.tax_category === '課税' ? `${c.tax_rate}%` : '非課税',
        creditInvoiceNumber: c.invoice_number || '-',
        creditInvoiceDate: formatDate(c.invoice_date),
        creditAcceptanceDate: formatDate(c.acceptance_date),
        creditRecordingDate: formatDate(c.recording_date),
        creditExpectedPaymentDate: formatDate(c.expected_credit_date),
        creditCategoryName: c.category_name,
        creditIsSbRelated: c.is_sb_related ? 'SB関連工事' : '-',
        creditElectronicBill:
          c.electronic_bill_ratio !== undefined
            ? `${c.electronic_bill_ratio * 100}%`
            : '-',
        creditNote: c.remarks,
        creditUpdatedAt: formatDate(c.updated_at),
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
        paymentRecordingDate: formatDate(d.recording_date),
        paymentExpectedDate: formatDate(d.expected_debit_date),
        paymentElectronicBill:
          d.electronic_bill_ratio !== undefined
            ? `${d.electronic_bill_ratio * 100}%`
            : '-',
        paymentNote: d.remarks,
        paymentUpdatedAt: formatDate(d.updated_at),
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
    debits,
    credits,
    processedTransactions,
    fetchTransactions,
    fetchTransactionsForParams,
  }
})
