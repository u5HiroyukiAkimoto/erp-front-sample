import type {
  supplierCategory,
  accountCategory,
} from '@/stores/suppliers/types/api'

export type SupplierData = {
  id: number // id
  code: number // 取引先コード
  name: string // 取引先名
  supplierTypeId: supplierCategory // 取引先種別
  jdlRegisteredName: string // JDL登録取引先名
  qualifiedBusinessNumber: string // 事業者番号
  bankName?: string // 銀行名
  bankCode?: string // 金融機関コード
  branchName?: string // 支店名
  branchCode?: string // 支店コード
  accountType: accountCategory | null // 口座種別
  accountNumber?: string // 口座番号
  accountHolderKana?: string // 口座名義人カナ
  phoneNumber: string // 電話番号
  address?: string // 住所
  hasMutualAid: boolean // 相互援助
  monthlyDebitDay: number // 毎月の支払日
  remarks: string // 備考
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type SupplierFormData = Omit<
  SupplierData,
  'id' | 'createdAt' | 'updatedAt'
>
