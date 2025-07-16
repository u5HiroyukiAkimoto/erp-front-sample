import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'

export type CsvHeader = {
  title: string
  value?: keyof SuppliersTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '取引先ID', value: 'code' },
  { title: '取引先名', value: 'name' },
  { title: '適格事業者番号', value: 'qualified_business_number' },
  { title: '費用の種別', value: 'cost_type' },
  { title: '毎月の支払日', value: 'monthly_debit_day' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
