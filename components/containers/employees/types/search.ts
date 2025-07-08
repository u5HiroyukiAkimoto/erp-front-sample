// 社員検索条件
export type SearchEmployees = {
  departmentId: number | null // 所属部署
  fullName: string // 氏名
  email: string // メールアドレス
  authorityGroup: string // 権限グループ
}
