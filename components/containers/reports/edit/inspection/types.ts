// 仕掛処理フォーム関連の型定義
export interface InspectionFormData {
  materialCost: number
  subcontractingCost: number
}

export interface InspectionFormProps {
  currentMaterialCost?: number
  currentSubcontractingCost?: number
  loading?: boolean
}
