export type BranchesData = {
  id: number //   拠点ID
  code: string // 拠点コード
  name: string // 拠点名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type BranchesFormData = Omit<
  BranchesData,
  'id' | 'createdAt' | 'updatedAt'
>
