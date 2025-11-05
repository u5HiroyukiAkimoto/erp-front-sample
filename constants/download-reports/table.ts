export const DEBIT_TABLE_HEADERS = [
  {
    title: 'No',
    value: 'itemNum',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-x border-gray-300',
    },
    cellProps: { class: 'border-x border-gray-300 text-nowrap' },
  },
  {
    title: '互助会加入',
    value: 'isMutualAid',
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
    value: 'category',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '支払先',
    value: 'payee',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '業者請求額（税込）',
    value: 'billingAmount',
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
    value: 'mutualAidFee',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: {
      class: 'border-r border-gray-300 text-nowrap text-right',
    },
  },
  {
    title: '差引金額',
    value: 'netAmount',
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
    value: 'paymentDueDate',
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
    value: 'itemNum',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-x border-gray-300',
    },
    cellProps: { class: 'border-x border-gray-300 text-nowrap' },
  },
  {
    title: '会社名',
    value: 'companyName',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: 'MTI請求額（税込）',
    value: 'mtiBillingAmount',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '入金予定日',
    value: 'paymentDueDate',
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
    title: '互助会加入',
    value: 'has_mutual_aid',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '科目名',
    value: 'category_name',
    sortable: true,
    color: 'primary',
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '支払先',
    value: 'supplier_name',
    sortable: true,
    headerProps: {
      class: '!bg-primary-light text-nowrap border-r border-gray-300',
    },
    cellProps: { class: 'border-r border-gray-300 text-nowrap' },
  },
  {
    title: '業者請求額（税込）',
    value: 'amount_pre_tax',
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
    value: 'amount_with_tax',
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
    value: 'expected_debit_date',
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
