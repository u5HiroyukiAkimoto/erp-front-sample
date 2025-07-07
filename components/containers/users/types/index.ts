export type UserData = {
  id: number // 社員ID
  userNumber: number // 社員番号
  departmentName: string // 所属部署名
  positionName: string // 役職名
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  authorityGroup: string // 権限グループ
  status: string // 在籍情報ステータス
}

export type TableDisplayUser = {
  id: number
  userNumber: number
  departmentName: string
  positionName: string
  fullName: string
  email: string
  authorityGroup: string
  status: string
}
