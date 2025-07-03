export type UserData = {
  id: number // 社員ID
  number: number // 社員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  department_id: number // 部署ID
}

type BaseAutoCompleteOption = {
  value: number
  title: string
}
export type ProjectOption = BaseAutoCompleteOption
export type SiteOption = BaseAutoCompleteOption
