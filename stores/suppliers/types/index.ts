export type SupplierData = {
  id: number // id
  code: string // 取引先コード
  name: string // 取引先名
  jdlName: string // JDL取引先名
  bankName: string // 銀行名
  bankCode: string // 金融機関コード
  branchName: string // 支店名
  branchCode: string // 支店コード
  accountType: number // 口座種別
  accountNumber: string // 口座番号
  accountHolderKana: string // 口座名義（半角カタカナ）
  phoneNumber: string // 電話番号（ハイフン含む文字列）
  address: string // 所在地
  qualifiedBusinessCode: string // 適格事業者コード
  monthlyPaymentDueDate: number // 毎月支払期限日
  isInMutualAid: number // 互助会参加有無
  remarks: string // 備考
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type SupplierFormData = Omit<
  SupplierData,
  'id' | 'createdAt' | 'updatedAt'
>
