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

export const useTransactionStore = defineStore('transaction', () => {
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
        departmentId: String(c.department_id), // 部門ID
        departmentCode: String(c.department_code), // 部門コード
        department: c.department_name, // 部門名
        projectId: String(c.project_id), // プロジェクトID
        project: c.project_name, // プロジェクト名
        projectCode: c.project_code, // プロジェクトコード
        orderId: String(c.order_id), // オーダーID
        code: c.order_code, // オーダーコード
        constructionName: c.order_name, // 工事名
        siteId: String(c.site_id), // サイトID
        siteCode: String(c.site_code), // サイトコード
        creditOrderNumber: c.order_number, // 注文書番号
        creditSupplierId: String(c.supplier_id), // 取引先 ID
        creditSupplierName: c.supplier_name, // 取引先名
        creditCategoryId: String(c.category_id), // 科目 ID
        creditCategoryCode: String(c.category_code), // 科目コード
        creditCategoryName: c.category_name, // 科目名
        creditIsSbRelated: c.is_sb_related ? '◯' : '✕', // SB関連工事か否か
        creditQualifiedBusinessNumber: String(c.qualified_business_number), // 適格事業者番号
        creditInvoiceAmountPreTax: c.amount_pre_tax.toLocaleString(), // 金額(税別)
        creditInvoiceAmountWithTax: c.amount_with_tax.toLocaleString(), // 金額(税込)
        creditTaxCategory: taxCategoryLabel(c.tax_category), // 課税区分 TAXABLE_11:課税 NON_TAXABLE_0:非課税
        creditTaxRate: taxRateLabel(c.tax_rate), // 税率
        creditRecordingDate: formatDate(c.recording_date), // 計上日 (YYYY-MM-DD)
        creditInvoiceDate: formatDate(c.invoice_date), // 請求書発行日 (YYYY-MM-DD)
        creditInvoiceNumber: c.invoice_number || '-', // 請求書番号
        creditInvoiceType: c.invoice_type, // 請求書種類
        creditBranchCode: c.branch_code, // 枝番
        creditAcceptanceDate: formatDate(c.acceptance_date), // 検収日 (YYYY-MM-DD)
        creditExecutedPaymentDate: formatDate(c.credit_date), // 入金日 (YYYY-MM-DD)
        creditExpectedPaymentDate: formatDate(c.expected_credit_date), // 入金予定日 (YYYY-MM-DD)
        creditElectronicBill: paymentMethodLabel(c.credit_method), // 入金方法
        creditBillIssueDate: formatDate(c.bill_issue_date), // 手形発生日 (YYYY-MM-DD)
        creditBillSiteDays: String(c.bill_site_days), // サイト日数(手形の場合)
        creditBillDueDate: formatDate(c.bill_due_date), // 手形期日 (YYYY-MM-DD)
        creditBillRatio: String(c.bill_ratio), // 手形比率
        creditEmployeeId: String(c.employee_id), // 作成者 (社員 ID)
        creditEmployeeNumber: String(c.employee_number), // 社員番号
        creditLastName: c.last_name, // 社員名 姓
        creditFirstName: c.first_name, // 社員名 名
        creditEmail: c.email, // メールアドレス
        creditNote: c.remarks ?? '-', // 備考
        creditUpdatedAt: dayjs(c.updated_at).isValid()
          ? dayjs(c.updated_at).format('YYYY/MM/DD HH:mm')
          : '-',
        paymentOrderNumber: '-',
        paymentSupplierName: '-',
        paymentSupplierId: '-',
        paymentCategoryId: '-',
        paymentCategoryCode: '-',
        paymentCategoryName: '-',
        paymentIsSbRelated: '-',
        paymentQualifiedBusinessNumber: '-',
        paymentAmountPreTax: '-',
        paymentAmountWithTax: '-',
        paymentTaxCategory: '-',
        paymentTaxRate: '-',
        paymentRecordingDate: '-',
        paymentInvoiceIssueDate: '-',
        paymentInvoiceNumber: '-',
        paymentExecutedDate: '-',
        paymentExpectedDate: '-',
        paymentElectronicBill: '-',
        paymentBillIssueDate: '-',
        paymentBillSiteDays: '-',
        paymentBillDueDate: '-',
        paymentBillRatio: '-',
        paymentEmployeeId: '-',
        paymentEmployeeNumber: '-',
        paymentLastName: '-',
        paymentFirstName: '-',
        paymentEmail: '-',
        paymentNote: '-',
        paymentUpdatedAt: '-',
        createdAt: c.created_at, // ソート用のキー
      })),
      ...debits.value.map((d) => ({
        id: d.id,
        type: '出金' as const,
        department: d.department_name, // 部門名
        departmentId: String(d.department_id), // 部門ID
        departmentCode: String(d.department_code), // 部門コード
        projectId: String(d.project_id), // プロジェクトID
        project: d.project_name, // プロジェクト名
        projectCode: d.project_code, // プロジェクトコード
        orderId: String(d.order_id), // オーダーID
        code: d.order_code, // オーダーコード
        constructionName: d.order_name, // 工事名
        siteId: String(d.site_id), // サイトID
        siteCode: String(d.site_code), // サイトコード
        creditOrderNumber: '-',
        creditSupplierId: '-',
        creditSupplierName: '-',
        creditCategoryId: '-',
        creditCategoryCode: '-',
        creditCategoryName: '-',
        creditIsSbRelated: '-',
        creditQualifiedBusinessNumber: '-',
        creditInvoiceAmountPreTax: '-',
        creditInvoiceAmountWithTax: '-',
        creditTaxCategory: '-',
        creditTaxRate: '-',
        creditRecordingDate: '-',
        creditInvoiceDate: '-',
        creditInvoiceNumber: '-',
        creditInvoiceType: '-',
        creditBranchCode: '-',
        creditAcceptanceDate: '-',
        creditExecutedPaymentDate: '-',
        creditExpectedPaymentDate: '-',
        creditElectronicBill: '-',
        creditBillIssueDate: '-',
        creditBillSiteDays: '-',
        creditBillDueDate: '-',
        creditBillRatio: '-',
        creditEmployeeId: '-',
        creditEmployeeNumber: '-',
        creditLastName: '-',
        creditFirstName: '-',
        creditEmail: '-',
        creditNote: '-',
        creditUpdatedAt: '-',
        paymentOrderNumber: String(d.order_number), // 注文書番号
        paymentSupplierName: d.supplier_name, // 取引先名
        paymentSupplierId: String(d.supplier_id), // 取引先 ID
        paymentCategoryId: String(d.category_id), // 科目 ID
        paymentCategoryCode: String(d.category_code), // 科目コード
        paymentCategoryName: d.category_name, // 科目名
        paymentIsSbRelated: d.is_sb_related ? '◯' : '✕', // SB関連工事か否か
        paymentQualifiedBusinessNumber: String(d.qualified_business_number), // 適格事業者番号
        paymentAmountPreTax: d.amount_pre_tax.toLocaleString(), // 金額(税別)
        paymentAmountWithTax: d.amount_with_tax.toLocaleString(), // 金額(税込)
        paymentTaxCategory: taxCategoryLabel(d.tax_category), // 課税区分 TAXABLE_31:課税 NON_TAXABLE_0:非課税
        paymentTaxRate: taxRateLabel(d.tax_rate), // 税率 STANDARD_8:8% STANDARD_10:10% REDUCED_8:減税8%
        paymentRecordingDate: formatDate(d.recording_date), // 計上日
        paymentInvoiceIssueDate: formatDate(d.invoice_issue_date), // 請求書発行日
        paymentInvoiceNumber: String(d.invoice_number), // 請求書番号
        paymentExecutedDate: formatDate(d.debit_date), // 出金日
        paymentExpectedDate: formatDate(d.expected_debit_date), // 出金予定日
        paymentElectronicBill: paymentMethodLabel(d.debit_method), // 出金方法
        paymentBillIssueDate: formatDate(d.bill_issue_date), // 発生日
        paymentBillSiteDays: String(d.bill_site_days), // サイト日数(手形の場合)
        paymentBillDueDate: formatDate(d.bill_due_date), // 手形期日
        paymentBillRatio: String(d.bill_ratio), // 手形比率
        paymentEmployeeId: String(d.employee_id), // 作成者 (社員 ID)
        paymentEmployeeNumber: String(d.employee_number), // 社員番号
        paymentLastName: d.last_name, // 社員名 姓
        paymentFirstName: d.first_name, // 社員名 名
        paymentEmail: d.email, // メールアドレス
        paymentNote: d.remarks ?? '-', // 備考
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
})
