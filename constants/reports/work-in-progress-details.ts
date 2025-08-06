export const WORK_IN_PROGRESS_DETAILS_TABLE_HEADERS = [
  {
    title: '金額（税抜）',
    value: 'formattedAmount',
    align: 'end' as const,
    headerProps: { class: 'bg-blue-50 whitespace-nowrap' },
    cellProps: { class: 'text-right font-semibold' },
  },
  {
    title: '区分（材料費/外注費）',
    value: 'category',
    align: 'center' as const,
    headerProps: { class: 'bg-blue-50 whitespace-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '該当月',
    value: 'targetMonth',
    align: 'center' as const,
    headerProps: { class: 'bg-blue-50 whitespace-nowrap' },
    cellProps: { class: 'text-center' },
  },
]
