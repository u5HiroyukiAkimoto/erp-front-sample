export type ProjectData = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  grossProfitMargin: number // 粗利益率
  operatingProfitMargin: number // 営業利益率
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type ProjectFormData = Omit<
  ProjectData,
  'id' | 'createdAt' | 'updatedAt'
>
