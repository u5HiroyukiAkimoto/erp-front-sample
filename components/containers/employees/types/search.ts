// 社員検索条件
export type SearchEmployees = {
  departmentId: number | null // 所属部署
  fullName: string // 氏名
  email: string // メールアドレス
  roleGroup: string // 権限グループ
  remark: string // 備考
}
