type Department = {
  id: string // 部門ID
  code: string // 部門コード
  name: string // 部門名
}
export type ProjectData = {
  id: string
  code: string
  name: string
  department: Department
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}
