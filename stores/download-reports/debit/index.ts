import type { LocationQuery } from 'vue-router'
import type { ReportDebitData } from '@/stores/download-reports/types'
import type {
  ReportDebitApiResponse,
  UpdateReportDebitRequest,
} from '@/stores/download-reports/types/api'

// 支払先一覧の初期データ
export const initialReportDebitData: ReportDebitData = {
  createdAt: '',
  summary: {
    amountWithTax: 0,
    offsetAmount: 0,
    mutualAidAmount: 0,
    subtractedAmount: 0,
  },
  details: [
    {
      id: 0,
      no: 0,
      departmentId: 0,
      departmentName: '',
      hasMutualAid: true,
      categoryId: 0,
      categoryName: '',
      supplierId: 0,
      supplierCode: 0,
      supplierName: '',
      amountWithTax: 0,
      offsetAmount: null,
      mutualAidAmount: null,
      subtractedAmount: 0,
      expectedDebitDate: '',
      remarks: '',
    },
  ],
}

export const useReportDebitStore = defineStore('reportDebit', () => {
  const { get, put } = useAuthenticatedFetch()
  const reportDebits = ref<ReportDebitData>({ ...initialReportDebitData })

  const fetchReportDebit = async (query?: LocationQuery) => {
    if (!query || Object.keys(query).length === 0) {
      return
    }

    const response = await get<ReportDebitApiResponse>('/v1/supplier-reports', {
      params: query,
    })

    if (!response) {
      throw new Error('報告書データが存在しません')
    }

    const reportDebit = response

    reportDebits.value = {
      createdAt: reportDebit.created_at,
      summary: {
        amountWithTax: reportDebit.summary.amount_with_tax,
        offsetAmount: reportDebit.summary.offset_amount,
        mutualAidAmount: reportDebit.summary.mutual_aid_amount,
        subtractedAmount: reportDebit.summary.subtracted_amount,
      },
      details: reportDebit.details.map((d) => ({
        id: d.id,
        no: d.no,
        departmentId: d.department_id,
        departmentName: d.department_name,
        hasMutualAid: d.has_mutual_aid,
        categoryId: d.category_id,
        categoryName: d.category_name,
        supplierId: d.supplier_id,
        supplierCode: d.supplier_code,
        supplierName: d.supplier_name,
        amountWithTax: d.amount_with_tax,
        offsetAmount: d.offset_amount,
        mutualAidAmount: d.mutual_aid_amount,
        subtractedAmount: d.subtracted_amount,
        expectedDebitDate: d.expected_debit_date,
        remarks: d.remarks,
      })),
    }
  }

  const updateReportDebit = async () => {
    const reportDebitData: UpdateReportDebitRequest =
      reportDebits.value.details.map((d) => ({
        id: d.id,
        offset_amount: d.offsetAmount ?? 0,
        mutual_aid_amount: d.mutualAidAmount ?? 0,
        remarks: d.remarks,
      }))

    await put(`/v1/supplier-reports`, reportDebitData)
  }

  // データをリセット
  const resetReportDebit = () => {
    reportDebits.value = { ...initialReportDebitData }
  }

  return {
    reportDebits,
    fetchReportDebit,
    updateReportDebit,
    resetReportDebit,
  }
})
