// 仕掛処理フォーム関連の型定義
export type InspectionFormData = {
  materialCost: number
  subcontractingCost: number
}

export type InspectionFormProps = {
  currentMaterialCost?: number
  currentSubcontractingCost?: number
  loading?: boolean
}
