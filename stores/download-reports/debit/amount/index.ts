import type { LocationQuery } from 'vue-router'
import type { ReportAmountData } from '@/stores/download-reports/types'
import type {
  ReportAmountApiResponse,
  UpdateReportDebitAmountRequest,
} from '@/stores/download-reports/types/api'

// 支払先一覧の初期データ
export const initialReportAmountData: ReportAmountData = {
  createdAt: '',
  outsourcing: {
    summary: { amountPreTax: 0, amountWithTax: 0 },
    details: [],
  },
  materials: {
    summary: { amountPreTax: 0, amountWithTax: 0 },
    details: [],
  },
  advance: {
    summary: { amountPreTax: 0, amountWithTax: 0 },
    details: [],
  },
  summary: {
    amountOfOutsourcing: 0,
    amountOfMaterials: 0,
    amountOfAdvance: 0,
    amount: 0,
    sbAmountOfOutsourcing: 0,
    sbAmountOfMaterials: 0,
    sbAmountOfAdvance: 0,
    sbAmount: 0,
    notSbAmountOfOutsourcing: 0,
    notSbAmountOfMaterials: 0,
    notSbAmountOfAdvance: 0,
    notSbAmount: 0,
  },
}

export const useReportDebitAmountStore = defineStore(
  'reportDebitAmount',
  () => {
    const { get, put } = useAuthenticatedFetch()
    const reportAmounts = ref<ReportAmountData>({ ...initialReportAmountData })

    // 共通マッピング関数
    const mapDetails = (
      details: ReportAmountApiResponse['outsourcing']['details']
    ) =>
      details.map((d) => ({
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
        amountPreTax: d.amount_pre_tax,
        amountWithTax: d.amount_with_tax,
        expectedDebitDate: d.expected_debit_date,
        remarks: d.remarks,
      }))

    const fetchReportAmount = async (query?: LocationQuery) => {
      if (!query || Object.keys(query).length === 0) {
        return
      }

      const response = await get<ReportAmountApiResponse>('/v1/debit-reports', {
        params: query,
      })

      if (!response) {
        throw new Error('報告書データが存在しません')
      }

      const r = response

      reportAmounts.value = {
        createdAt: r.created_at,
        outsourcing: {
          summary: {
            amountPreTax: r.outsourcing.summary.amount_pre_tax,
            amountWithTax: r.outsourcing.summary.amount_with_tax,
          },
          details: mapDetails(r.outsourcing.details),
        },
        materials: {
          summary: {
            amountPreTax: r.materials.summary.amount_pre_tax,
            amountWithTax: r.materials.summary.amount_with_tax,
          },
          details: mapDetails(r.materials.details),
        },
        advance: {
          summary: {
            amountPreTax: r.advance.summary.amount_pre_tax,
            amountWithTax: r.advance.summary.amount_with_tax,
          },
          details: mapDetails(r.advance.details),
        },
        summary: {
          amountOfOutsourcing: r.summary.amount_of_outsourcing,
          amountOfMaterials: r.summary.amount_of_materials,
          amountOfAdvance: r.summary.amount_of_advance,
          amount: r.summary.amount,
          sbAmountOfOutsourcing: r.summary.sb_amount_of_outsourcing,
          sbAmountOfMaterials: r.summary.sb_amount_of_materials,
          sbAmountOfAdvance: r.summary.sb_amount_of_advance,
          sbAmount: r.summary.sb_amount,
          notSbAmountOfOutsourcing: r.summary.not_sb_amount_of_outsourcing,
          notSbAmountOfMaterials: r.summary.not_sb_amount_of_materials,
          notSbAmountOfAdvance: r.summary.not_sb_amount_of_advance,
          notSbAmount: r.summary.not_sb_amount,
        },
      }
    }

    const updateReportAmount = async () => {
      const allDetails = [
        ...reportAmounts.value.outsourcing.details,
        ...reportAmounts.value.materials.details,
        ...reportAmounts.value.advance.details,
      ]

      const reportAmountData: UpdateReportDebitAmountRequest = allDetails.map(
        (d) => ({
          id: d.id,
          amount_with_tax: d.amountWithTax ?? 0,
          remarks: d.remarks,
        })
      )

      await put(`/v1/debit-reports`, reportAmountData)
    }

    // データをリセット
    const resetReportAmount = () => {
      reportAmounts.value = { ...initialReportAmountData }
    }

    return {
      reportAmounts,
      fetchReportAmount,
      updateReportAmount,
      resetReportAmount,
    }
  }
)
