export const DEBIT_TABLE_HEADERS = [
  {
    title: 'No',
    value: 'no',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-x border-gray-300 w-[40px]',
    },
    cellProps: { class: 'border-x border-gray-300 text-nowrap' },
  },
  {
    title: '部門名',
    value: 'departmentName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap',
    },
  },
  {
    title: '互助会加入',
    value: 'hasMutualAid',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-center',
    },
  },
  {
    title: '科目名',
    value: 'categoryName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '支払先',
    value: 'supplierName',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '業者請求額（税込）',
    value: 'amountWithTax',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '相殺金額',
    value: 'offsetAmount',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '互助会費',
    value: 'mutualAidAmount',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '差引支払金額',
    value: 'subtractedAmount',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '支払予定日',
    value: 'expectedDebitDate',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
] as const

export const CREDIT_TABLE_HEADERS = [
  {
    title: 'No',
    value: 'no',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-x border-gray-300',
    },
    cellProps: { class: 'border-x border-gray-300 text-nowrap' },
  },
  {
    title: '部門名',
    value: 'departmentName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '会社名',
    value: 'supplierName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: 'MTI請求額（税込）',
    value: 'amountWithTax',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '入金予定日',
    value: 'expectedCreditDate',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
] as const

export const AMOUNT_TABLE_HEADERS = [
  {
    title: 'No',
    value: 'no',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-x border-gray-300',
    },
    cellProps: { class: 'border-x border-gray-300 text-nowrap' },
  },
  {
    title: '部門名',
    value: 'departmentName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '互助会加入',
    value: 'hasMutualAid',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '科目名',
    value: 'categoryName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '支払先',
    value: 'supplierName',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '業者請求額（税込）',
    value: 'amountPreTax',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '業者請求額（税別）',
    value: 'amountWithTax',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '支払予定日',
    value: 'expectedDebitDate',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
] as const
