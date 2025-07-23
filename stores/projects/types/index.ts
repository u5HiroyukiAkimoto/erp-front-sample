export type ProjectData = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  departmentId: string // 部門ID
  departmentCode: string // 部門コード
  departmentName: string // 部門名
  grossProfitMargin: number // 粗利益率
  operatingProfitMargin: number // 営業利益率
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type ProjectFormData = Omit<
  ProjectData,
  'id' | 'createdAt' | 'updatedAt'
>
