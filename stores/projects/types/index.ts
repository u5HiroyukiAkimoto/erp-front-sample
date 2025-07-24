export type ProjectData = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department: {
    id: number | null // 部門ID
    code: number | null // 部門コード
    name: string | null // 部門名
  }
  targetGrossProfitRate: number // 粗利益率
  targetOrdinaryProfitRate: number // 営業利益率
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type ProjectFormData = Omit<
  ProjectData,
  'id' | 'createdAt' | 'updatedAt'
>
