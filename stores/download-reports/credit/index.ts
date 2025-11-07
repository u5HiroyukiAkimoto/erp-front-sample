import type { LocationQuery } from 'vue-router'
import type { ReportCreditData } from '@/stores/download-reports/types'
import type {
  ReportCreditApiResponse,
  UpdateReportCreditRequest,
} from '@/stores/download-reports/types/api'

// 支払先一覧の初期データ
export const initialReportCreditData: ReportCreditData = {
  createdAt: '',
  summary: {
    amountWithTax: 0,
  },
  details: [
    {
      id: 0,
      no: 0,
      departmentId: 0,
      departmentName: '',
      supplierId: 0,
      supplierName: '',
      amountWithTax: 0,
      expectedCreditDate: '',
      remarks: '',
    },
  ],
}

export const useReportCreditStore = defineStore('reportCredit', () => {
  const { get, put } = useAuthenticatedFetch()
  const reportCredits = ref<ReportCreditData>({ ...initialReportCreditData })

  const fetchReportCredit = async (query?: LocationQuery) => {
    if (!query || Object.keys(query).length === 0) {
      return
    }

    const response = await get<ReportCreditApiResponse>('/v1/credit-reports', {
      params: query,
    })

    if (!response) {
      throw new Error('報告書データが存在しません')
    }

    const reportCredit = response

    reportCredits.value = {
      createdAt: reportCredit.created_at,
      summary: {
        amountWithTax: reportCredit.summary.amount_with_tax,
      },
      details: reportCredit.details.map((d) => ({
        id: d.id,
        no: d.no,
        departmentId: d.department_id,
        departmentName: d.department_name,
        supplierId: d.supplier_id,
        supplierName: d.supplier_name,
        amountWithTax: d.amount_with_tax,
        expectedCreditDate: d.expected_credit_date,
        remarks: d.remarks,
      })),
    }
  }

  const updateReportCredit = async () => {
    const reportCreditData: UpdateReportCreditRequest =
      reportCredits.value.details.map((d) => ({
        id: d.id,
        amount_with_tax: d.amountWithTax ?? 0,
        remarks: d.remarks,
      }))

    await put(`/v1/credit-reports`, reportCreditData)
  }

  // データをリセット
  const resetReportCredit = () => {
    reportCredits.value = { ...initialReportCreditData }
  }

  return {
    reportCredits,
    fetchReportCredit,
    updateReportCredit,
    resetReportCredit,
  }
})
