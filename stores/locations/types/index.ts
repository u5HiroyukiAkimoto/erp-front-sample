export type LocationData = {
  id: number // 拠点ID
  code: number // 拠点コード
  name: string // 拠点名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type LocationFormData = Omit<
  LocationData,
  'id' | 'createdAt' | 'updatedAt'
>
