export type DepartmentData = {
  id: number // 部門ID
  code: number // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
  locationId: number // 拠点ID（必須）
  locationName?: string // 拠点名（表示用）
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type DepartmentFormData = Omit<
  DepartmentData,
  'id' | 'createdAt' | 'updatedAt'
>
