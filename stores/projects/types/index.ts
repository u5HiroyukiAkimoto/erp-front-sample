export type ProjectsData = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  gross_profit_margin: number // 粗利益率
  operating_profit_margin: number // 営業利益率
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type ProjectsFormData = Omit<
  ProjectsData,
  'id' | 'createdAt' | 'updatedAt'
>
