export type ProjectData = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department: {
    id: string // 部門ID
    code: string // 部門コード
    name: string // 部門名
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
