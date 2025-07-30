import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
  // TransactionApiRequest,
} from '~/stores/transactions/types/api'
import type {
  // GetCreditApiResponse,
  // GetDebitApiResponse,
  ReportsApiRequest,
} from '~/stores/reports/api'
import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'
// import type { Tabs } from '@/components/containers/transactions/types/search'

export const useReportsStore = defineStore('transaction', () => {
  const { get } = useAuthenticatedFetch()
  const credits = ref<GetCreditApiResponse[]>([])
  const debits = ref<GetDebitApiResponse[]>([])

  const fetchTransactionsData = async (query?: LocationQuery) => {
    const [creditsResponse, debitsResponse] = await Promise.all([
      get<GetCreditApiResponse[]>('/v1/credits', {
        params: query,
      }),
      get<GetDebitApiResponse[]>('/v1/debits', {
        params: query,
      }),
    ])
    credits.value = creditsResponse
    debits.value = debitsResponse
  }

  // const fetchCredits = async (query?: LocationQuery) => {
  //   credits.value = await get<GetCreditApiResponse[]>('/v1/credits', {
  //     params: query,
  //   })
  // }

  // const fetchDebits = async (query?: LocationQuery) => {
  //   debits.value = await get<GetDebitApiResponse[]>('/v1/debits', {
  //     params: query,
  //   })
  // }

  // const fetchReports = async (query: LocationQuery, tab: Tabs) => {
  //   // query オブジェクトから 'tab' プロパティを除外
  //   const restQuery = Object.fromEntries(
  //     Object.entries(query).filter(([key]) => key !== 'tab')
  //   )
  //   console.log('tab', tab)
  //   console.log('query', query)
  //   console.log('restQuery', restQuery)

  //   if (tab === 'credits') {
  //     await fetchCredits(restQuery)
  //     debits.value = []
  //   } else if (tab === 'debits') {
  //     await fetchDebits(restQuery)
  //     credits.value = []
  //   } else {
  //     await fetchTransactionsData(restQuery)
  //   }
  // }

  const fetchReportsFromSearch = async (
    params: ReportsApiRequest
  ): Promise<void> => {
    console.log('fetchReportsFromSearch', params)
    // query オブジェクトから 値がないプロパティを除外
    // const restQuery = Object.fromEntries(
    //   Object.entries(params).filter(
    //     ([, value]) => value !== '' && value !== null
    //   )
    // ) as LocationQuery

    // await fetchReports(restQuery, params.type)
  }

  const processedTransactions = computed<TransactionsTableItem[]>(() => {
    const combined = [
      ...credits.value.map((c) => ({
        id: c.id,
        type: '入金' as const,
        departmentId: c.department_id, // 部門ID
        departmentCode: c.department_code, // 部門コード
        department: c.department_name, // 部門名
        projectId: c.project_id, // プロジェクトID
        project: c.project_name, // プロジェクト名
        projectCode: c.project_code, // プロジェクトコード
        orderId: c.order_id, // オーダーID
        code: c.order_code, // オーダーコード
        constructionName: c.order_name, // 工事名
        siteId: c.site_id, // サイトID
        creditOrderNumber: c.order_number, // 注文書番号
        creditSupplierId: c.supplier_id, // 取引先 ID
        creditSupplierName: c.supplier_name, // 取引先名
        creditCategoryId: c.category_id, // 科目 ID
        creditCategoryCode: c.category_code, // 科目コード
        creditCategoryName: c.category_name, // 科目名
        creditIsSbRelated: c.is_sb_related, // SB関連工事か否か
        creditQualifiedBusinessNumber: c.qualified_business_number, // 適格事業者番号
        creditInvoiceAmountPreTax: c.amount_pre_tax, // 金額(税別)
        creditInvoiceAmountWithTax: c.amount_with_tax, // 金額(税込)
        creditInterimWipReceivedWithTax: c.interim_wip_received_with_tax, // 中間金内 未成受入相当額（税込）
        creditInterimWipReceivedPreTax: c.interim_wip_received_pre_tax, // 中間金内 未成受入相当額（税別）
        creditInterimCompletedWorkWithTax: c.interim_completed_work_with_tax, // 中間金内 完成出来高相当額（税込）
        creditInterimCompletedWorkPreTax: c.interim_completed_work_pre_tax, // 中間金内 完成出来高相当額（税別）
        creditCashAmountWithTax: c.cash_amount_with_tax, // 現金振込額（税込）
        creditCashAmountPreTax: c.cash_amount_pre_tax, // 現金振込額（税別）
        creditBillAmountWithTax: c.bill_amount_with_tax, // でんさい/手形 振込額（税込）
        creditBillAmountPreTax: c.bill_amount_pre_tax, // でんさい/手形 振込額（税別）
        creditTaxCategory: c.tax_category, // 課税区分 TAXABLE_11:課税 NON_TAXABLE_0:非課税
        creditTaxRate: c.tax_rate, // 税率
        creditRecordingDate: c.recording_date, // 計上日 (YYYY-MM-DD)
        creditInvoiceDate: c.invoice_date, // 請求書発行日 (YYYY-MM-DD)
        creditInvoiceNumber: c.invoice_number || null, // 請求書番号
        creditInvoiceType: c.invoice_type, // 請求書種類
        creditBranchCode: c.branch_code, // 枝番
        creditAcceptanceDate: c.acceptance_date, // 検収日 (YYYY-MM-DD)
        creditExecutedPaymentDate: c.credit_date, // 入金日 (YYYY-MM-DD)
        creditExpectedPaymentDate: c.expected_credit_date, // 入金予定日 (YYYY-MM-DD)
        creditElectronicBill: c.credit_method, // 入金方法
        creditBillIssueDate: c.bill_issue_date, // 手形発生日 (YYYY-MM-DD)
        creditBillSiteDays: c.bill_site_days, // サイト日数(手形の場合)
        creditBillDueDate: c.bill_due_date, // 手形期日 (YYYY-MM-DD)
        creditBillRatio: c.bill_ratio, // 手形比率
        creditEmployeeId: c.employee_id, // 作成者 (社員 ID)
        creditEmployeeNumber: c.employee_number, // 社員番号
        creditLastName: c.last_name, // 社員名 姓
        creditFirstName: c.first_name, // 社員名 名
        creditEmail: c.email, // メールアドレス
        creditNote: c.remarks ?? null, // 備考
        creditUpdatedAt: dayjs(c.updated_at).isValid() ? c.updated_at : null,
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
        createdAt: c.created_at, // ソート用のキー
      })),
      ...debits.value.map((d) => ({
        id: d.id,
        type: '出金' as const,
        departmentId: d.department_id, // 部門ID
        departmentCode: d.department_code, // 部門コード
        department: d.department_name, // 部門名
        projectId: d.project_id, // プロジェクトID
        project: d.project_name, // プロジェクト名
        projectCode: d.project_code, // プロジェクトコード
        orderId: d.order_id, // オーダーID
        code: d.order_code, // オーダーコード
        constructionName: d.order_name, // 工事名
        siteId: d.site_id, // サイトID
        creditOrderNumber: null,
        creditSupplierId: null,
        creditSupplierName: null,
        creditCategoryId: null,
        creditCategoryCode: null,
        creditCategoryName: null,
        creditIsSbRelated: null,
        creditQualifiedBusinessNumber: null,
        creditInvoiceAmountPreTax: null,
        creditInvoiceAmountWithTax: null,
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
        creditInvoiceNumber: null,
        creditInvoiceType: null,
        creditBranchCode: null,
        creditAcceptanceDate: null,
        creditExecutedPaymentDate: null,
        creditExpectedPaymentDate: null,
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
        creditNote: null,
        creditUpdatedAt: null,
        paymentOrderNumber: d.order_number, // 注文書番号
        paymentSupplierName: d.supplier_name, // 取引先名
        paymentSupplierId: d.supplier_id, // 取引先 ID
        paymentCategoryId: d.category_id, // 科目 ID
        paymentCategoryCode: d.category_code, // 科目コード
        paymentCategoryName: d.category_name, // 科目名
        paymentIsSbRelated: d.is_sb_related, // SB関連工事か否か
        paymentQualifiedBusinessNumber: d.qualified_business_number, // 適格事業者番号
        paymentAmountPreTax: d.amount_pre_tax, // 金額(税別)
        paymentAmountWithTax: d.amount_with_tax, // 金額(税込)
        paymentTaxCategory: d.tax_category, // 課税区分 TAXABLE_31:課税 NON_TAXABLE_0:非課税
        paymentTaxRate: d.tax_rate, // 税率 STANDARD_8:8% STANDARD_10:10% REDUCED_8:減税8%
        paymentRecordingDate: d.recording_date, // 計上日
        paymentInvoiceIssueDate: d.invoice_issue_date, // 請求書発行日
        paymentInvoiceNumber: d.invoice_number, // 請求書番号
        paymentExecutedDate: d.debit_date, // 出金日
        paymentExpectedDate: d.expected_debit_date, // 出金予定日
        paymentElectronicBill: d.debit_method, // 出金方法
        paymentBillIssueDate: d.bill_issue_date, // 発生日
        paymentBillSiteDays: d.bill_site_days, // サイト日数(手形の場合)
        paymentBillDueDate: d.bill_due_date, // 手形期日
        paymentBillRatio: d.bill_ratio, // 手形比率
        paymentEmployeeId: d.employee_id, // 作成者 (社員 ID)
        paymentEmployeeNumber: d.employee_number, // 社員番号
        paymentLastName: d.last_name, // 社員名 姓
        paymentFirstName: d.first_name, // 社員名 名
        paymentEmail: d.email, // メールアドレス
        paymentNote: d.remarks ?? null, // 備考
        paymentUpdatedAt: dayjs(d.updated_at).isValid() ? d.updated_at : null,
        createdAt: d.created_at, // ソート用のキー
      })),
    ]
    // 作成日（降順）でソート
    combined.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    // idの重複があった場合の処置
    const withViewNumber = combined.map((item, index) => ({
      ...item,
      viewNumber: index + 1,
    }))

    return withViewNumber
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
    // fetchTransactions,
    fetchTransactionsData,
    fetchReportsFromSearch,
    creditTotals,
    debitTotals,
  }
})
