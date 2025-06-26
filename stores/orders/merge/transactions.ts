import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  TaxRate,
  DebitTaxCategory,
  CreditTaxCategory,
  PaymentCategory,
  GetCreditApiResponse,
  GetDebitApiResponse,
  TransactionApiRequest,
} from '~/stores/transactions/types/api'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'
import type { Tabs } from '@/components/containers/transactions/types/search'

export const useOrderMergeTransactionStore = defineStore(
  'orderMergeTransaction',
  () => {
    const runtimeConfig = useRuntimeConfig()
    const BASE_URL = runtimeConfig.public.config.baseURL
    const credits = ref<GetCreditApiResponse[]>([])
    const debits = ref<GetDebitApiResponse[]>([])

    const fetchTransactionsData = async (query?: LocationQuery) => {
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<GetCreditApiResponse[]>('/v1/credits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
        $fetch<GetDebitApiResponse[]>('/v1/debits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
      ])
      credits.value = creditsResponse
      debits.value = debitsResponse
    }

    const fetchCredits = async (query?: LocationQuery) => {
      credits.value = await $fetch<GetCreditApiResponse[]>('/v1/credits', {
        method: 'GET',
        baseURL: BASE_URL,
        params: query,
      })
    }

    const fetchDebits = async (query?: LocationQuery) => {
      debits.value = await $fetch<GetDebitApiResponse[]>('/v1/debits', {
        method: 'GET',
        baseURL: BASE_URL,
        params: query,
      })
    }

    const fetchTransactions = async (query: LocationQuery, tab: Tabs) => {
      // query オブジェクトから 'tab' プロパティを除外
      const restQuery = Object.fromEntries(
        Object.entries(query).filter(([key]) => key !== 'tab')
      )

      if (tab === 'credits') {
        await fetchCredits(restQuery)
        debits.value = []
      } else if (tab === 'debits') {
        await fetchDebits(restQuery)
        credits.value = []
      } else {
        await fetchTransactionsData(restQuery)
      }
    }

    const fetchTransactionsFromSearch = async (
      params: TransactionApiRequest
    ): Promise<void> => {
      // query オブジェクトから 値がないプロパティを除外
      const restQuery = Object.fromEntries(
        Object.entries(params).filter(
          ([, value]) => value !== '' && value !== null
        )
      ) as LocationQuery

      await fetchTransactions(restQuery, params.type)
    }

    const processedTransactions = computed<UiTransactionsTableItem[]>(() => {
      const formatDate = (dateString: string | null | undefined) => {
        if (!dateString) return '-'

        const d = dayjs(dateString, 'YYYY-MM-DD')
        if (!d.isValid()) return '-'

        return d.format('YYYY/MM/DD')
      }

      const taxCategoryLabel = (
        category: DebitTaxCategory | CreditTaxCategory
      ) => {
        switch (category) {
          case 'TAXABLE_31':
            return '課税'
          case 'TAXABLE_11':
            return '課税'
          case 'NON_TAXABLE_0':
            return '非課税'
          default:
            return '-'
        }
      }

      const taxRateLabel = (rate: TaxRate | '') => {
        if (rate === '') return '-'
        switch (rate) {
          case 'STANDARD_8':
            return '8%'
          case 'STANDARD_10':
            return '10%'
          case 'REDUCED_8':
            return '減税8%'
          default:
            return '-'
        }
      }

      const paymentMethodLabel = (method: PaymentCategory) => {
        switch (method) {
          case 'CASH':
            return '現金のみ'
          case 'BILL':
            return '手形のみ'
          case 'ELECTRONIC_BILL':
            return 'でんさいのみ'
          case 'CASH_AND_BILL':
            return '現金と手形'
          case 'CASH_AND_ELECTRONIC_BILL':
            return '現金とでんさい'
          default:
            return '-'
        }
      }

      const combined = [
        ...credits.value.map((c) => ({
          id: c.id,
          type: '入金' as const,
          department: c.department_name,
          project: c.project_name,
          siteId: String(c.site_id),
          orderId: String(c.order_id),
          code: c.order_code,
          constructionName: c.order_name,
          creditSupplierName: c.supplier_name,
          creditOrderNumber: c.order_number,
          creditInvoiceAmountPreTax: c.amount_pre_tax.toLocaleString(),
          creditInvoiceAmountWithTax: c.amount_with_tax.toLocaleString(),
          creditTaxCategory: taxCategoryLabel(c.tax_category),
          creditTaxRate: taxRateLabel(c.tax_rate),
          creditInvoiceNumber: c.invoice_number || '-',
          creditInvoiceDate: formatDate(c.invoice_date),
          creditAcceptanceDate: formatDate(c.acceptance_date),
          creditRecordingDate: formatDate(c.recording_date),
          creditExpectedPaymentDate: formatDate(c.expected_credit_date),
          creditCategoryName: c.category_name,
          creditIsSbRelated: c.is_sb_related ? '◯' : '✕',
          creditElectronicBill: paymentMethodLabel(c.credit_method),
          creditNote: c.remarks ?? '-',
          creditUpdatedAt: dayjs(c.updated_at).isValid()
            ? dayjs(c.updated_at).format('YYYY/MM/DD HH:mm')
            : '-',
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
          id: d.id,
          type: '出金' as const,
          department: d.department_name,
          project: d.project_name,
          siteId: String(d.site_id),
          orderId: String(d.order_id),
          code: d.order_code,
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
          paymentAmountPreTax: d.amount_pre_tax.toLocaleString(),
          paymentAmountWithTax: d.amount_with_tax.toLocaleString(),
          paymentTaxCategory: taxCategoryLabel(d.tax_category),
          paymentTaxRate: taxRateLabel(d.tax_rate),
          paymentRecordingDate: formatDate(d.recording_date),
          paymentExpectedDate: formatDate(d.expected_debit_date),
          paymentElectronicBill: paymentMethodLabel(d.debit_method),
          paymentNote: d.remarks ?? '-',
          paymentUpdatedAt: dayjs(d.updated_at).isValid()
            ? dayjs(d.updated_at).format('YYYY/MM/DD HH:mm')
            : '-',
          createdAt: d.created_at, // ソート用のキー
        })),
      ]
      // 作成日（降順）でソート
      return combined.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    })

    const creditTotals = computed(() => {
      return credits.value.reduce(
        (totals, credit) => {
          totals.preTax += credit.amount_pre_tax
          totals.withTax += credit.amount_with_tax
          return totals
        },
        { preTax: 0, withTax: 0 }
      )
    })

    const debitTotals = computed(() => {
      return debits.value.reduce(
        (totals, debit) => {
          totals.preTax += debit.amount_pre_tax
          totals.withTax += debit.amount_with_tax
          return totals
        },
        { preTax: 0, withTax: 0 }
      )
    })

    return {
      debits,
      credits,
      processedTransactions,
      fetchTransactions,
      fetchTransactionsData,
      fetchTransactionsFromSearch,
      creditTotals,
      debitTotals,
    }
  }
)
