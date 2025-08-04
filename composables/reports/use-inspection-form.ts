import type { ReportsEditData } from '@/stores/reports/edit/types'

export interface InspectionData {
  materialCost: number
  subcontractingCost: number
}

export const useInspectionForm = (reportData?: ReportsEditData) => {
  // フォームデータ
  const inspectionForm = ref<InspectionData>({
    materialCost: reportData?.materialCostMonthly || 0,
    subcontractingCost: reportData?.subcontractingCostMonthly || 0,
  })

  // フォームの妥当性
  const isFormValid = ref(false)

  // 現在値の取得
  const getCurrentValues = () => ({
    materialCost: reportData?.materialCostMonthly || 0,
    subcontractingCost: reportData?.subcontractingCostMonthly || 0,
  })

  // フォームリセット
  const resetForm = () => {
    inspectionForm.value = {
      materialCost: reportData?.materialCostMonthly || 0,
      subcontractingCost: reportData?.subcontractingCostMonthly || 0,
    }
  }

  // バリデーション
  const validateForm = () => {
    return (
      inspectionForm.value.materialCost >= 0 &&
      inspectionForm.value.subcontractingCost >= 0
    )
  }

  // フォームデータの取得
  const getFormData = (): InspectionData => ({
    ...inspectionForm.value,
  })

  return {
    inspectionForm,
    isFormValid,
    getCurrentValues,
    resetForm,
    validateForm,
    getFormData,
  }
}
