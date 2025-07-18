import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'

export type CsvHeader = {
  title: string
  value?: keyof SuppliersTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '取引先ID', value: 'code' },
  { title: '取引先名', value: 'name' },
  { title: 'JDL取引先名', value: 'jdlName' },
  { title: '銀行名', value: 'bankName' },
  { title: '金融機関コード', value: 'bankCode' },
  { title: '支店名', value: 'branchName' },
  { title: '支店コード', value: 'branchCode' },
  { title: '口座種別', value: 'accountType' },
  { title: '口座番号', value: 'accountNumber' },
  { title: '口座名義', value: 'accountHolderKana' },
  { title: '電話番号', value: 'phoneNumber' },
  { title: '所在地', value: 'address' },
  { title: '適格事業者コード', value: 'qualifiedBusinessCode' },
  { title: '毎月支払期限日', value: 'monthlyPaymentDueDate' },
  { title: '互助会参加有無', value: 'isInMutualAid' },
  { title: '備考', value: 'remarks' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
