export type SupplierApiResponse = {
  id: number // id
  code: number // 取引先コード
  name: string // 取引先名
  supplier_type_id: number // 取引先種別
  jdl_registered_name: string // JDL登録取引先名
  qualified_business_number: string // 事業者番号
  bank_name: string // 銀行名
  bank_code: string // 金融機関コード
  branch_name: string // 支店名
  branch_code: string // 支店コード
  account_type: string // 口座種別
  account_number: string // 口座番号
  account_holder_kana: string // 口座名義人カナ
  phone_number: string // 電話番号
  address: string // 住所
  has_mutual_aid: boolean // 相互援助
  monthly_debit_day: number // 毎月の支払日
  remarks: string // 備考
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 作成・更新のリクエスト型
export type CreateSupplierRequest = {
  code: number // 取引先コード
  name: string // 取引先名
  supplier_type_id: number // 取引先種別
  jdl_registered_name: string // JDL登録取引先名
  qualified_business_number: string // 事業者番号
  bank_name: string // 銀行名
  bank_code: string // 金融機関コード
  branch_name: string // 支店名
  branch_code: string // 支店コード
  account_type: string // 口座種別
  account_number: string // 口座番号
  account_holder_kana: string // 口座名義人カナ
  phone_number: string // 電話番号
  address: string // 住所
  has_mutual_aid: boolean // 相互援助
  monthly_debit_day: number // 毎月の支払日
  remarks: string // 備考
}

export type UpdateSupplierRequest = {
  code: number // 取引先コード
  name: string // 取引先名
  supplier_type_id: number // 取引先種別
  jdl_registered_name: string // JDL登録取引先名
  qualified_business_number: string // 事業者番号
  bank_name: string // 銀行名
  bank_code: string // 金融機関コード
  branch_name: string // 支店名
  branch_code: string // 支店コード
  account_type: string // 口座種別
  account_number: string // 口座番号
  account_holder_kana: string // 口座名義人カナ
  phone_number: string // 電話番号
  address: string // 住所
  has_mutual_aid: boolean // 相互援助
  monthly_debit_day: number // 毎月の支払日
  remarks: string // 備考
}
