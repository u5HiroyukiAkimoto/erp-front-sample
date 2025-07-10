import type { PaymentCategory } from '@/stores/transactions/types/api'

export const PAYMENT_METHOD_OPTIONS = [
  {
    label: '全て',
    value: null,
  },
  {
    label: '現金のみ',
    value: 'CASH',
  },
  {
    label: '手形のみ',
    value: 'BILL',
  },
  {
    label: 'でんさいのみ',
    value: 'ELECTRONIC_BILL',
  },
  {
    label: '現金と手形',
    value: 'CASH_AND_BILL',
  },
  {
    label: '現金とでんさい',
    value: 'CASH_AND_ELECTRONIC_BILL',
  },
] as { label: string; value: PaymentCategory | null }[]
export const IS_SB_RELATED_TYPE_OPTIONS = [
  {
    label: '全て',
    value: null,
  },
  {
    label: 'SB関連工事',
    value: true,
  },
  {
    label: 'SB非関連工事',
    value: false,
  },
]
