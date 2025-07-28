export type IndustryData = {
  id: number // 建設業業種ID
  code: string // 建設業業種コード
  name: string // 建設業業種名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type IndustryFormData = Omit<
  IndustryData,
  'id' | 'createdAt' | 'updatedAt'
>
