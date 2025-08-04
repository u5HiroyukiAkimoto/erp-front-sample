import type { InspectionFormData } from '@/components/containers/reports/edit/inspection/types'

export const useInspectionForm = () => {
  // バリデーション
  const validateForm = (inspectionData: InspectionFormData) => {
    return (
      inspectionData.materialCost >= 0 && inspectionData.subcontractingCost >= 0
    )
  }

  return {
    validateForm,
  }
}
