export type SuppliersTableItem = {
  id: number
  code: number
  name: string
  category: boolean // 種別
  jdlRegisteredName: string // JDL取引先名
  qualifiedBusinessNumber: string // 適格事業者コード
  bankName: string // 銀行名
  bankCode: string // 金融機関コード
  branchName: string // 支店名
  branchCode: string // 支店コード
  accountType: number // 口座種別
  accountNumber: string // 口座番号
  accountHolderKana: string // 口座名義（半角カタカナ）
  phoneNumber: string // 電話番号（ハイフン含む文字列）
  address: string // 所在地
  hasMutualAid: boolean // 互助会参加有無
  monthlyDebitDay: number // 毎月支払期限日
  remarks: string // 備考
  createdAt: string
  updatedAt: string
}
