export type UserData = {
  id: number | null // ユーザーID
  lastName: string // 姓
  firstName: string // 名
  userNumber: string // 社員番号
  email: string // メールアドレス
  departmentName: number | null // 所属部署
  departmentNumber: number | null // 所属部署コード
  authorityGroup: number | null // 権限グループ
}

type BaseAutoCompleteOption = {
  value: number
  label?: number
  title: string
}

export type departmentOption = BaseAutoCompleteOption
