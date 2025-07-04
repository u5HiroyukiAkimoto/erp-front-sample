export const TRANSACTION_TABLE_HEADERS = [
  {
    title: '入/出',
    value: 'type',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '部門',
    value: 'department',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'サイトID',
    value: 'siteCode',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'オーダーID',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'constructionName',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '入金情報',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-ldark text-nowrap !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '顧客名',
        value: 'creditSupplierName',
        sortable: true,
        headerProps: {
          class:
            '!bg-primary-ldark text-nowrap !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '客先の注文書番号',
        value: 'creditOrderNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求金額(税別)',
        value: 'creditInvoiceAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求金額(税込)',
        value: 'creditInvoiceAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '課税区分',
        value: 'creditTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '税率',
        value: 'creditTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: 'MTI発行した請求書番号',
        value: 'creditInvoiceNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求日',
        value: 'creditInvoiceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '検収日',
        value: 'creditAcceptanceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '計上日',
        value: 'creditRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '入金予定日',
        value: 'creditExpectedPaymentDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '科目名',
        value: 'creditCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: 'SB関連工事か否か',
        value: 'creditIsSbRelated',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '入金方法',
        value: 'creditElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '備考',
        value: 'creditNote',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '更新日時',
        value: 'creditUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
    ],
  },
  {
    title: '出金情報',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-light text-nowrap !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '支払先名',
        value: 'paymentSupplierName',
        sortable: true,
        headerProps: {
          class:
            '!bg-primary-light text-nowrap !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '適格事業者番号',
        value: 'paymentQualifiedBusinessNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '科目名',
        value: 'paymentCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '支払金額(税別)',
        value: 'paymentAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払金額(税込)',
        value: 'paymentAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '課税区分',
        value: 'paymentTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '税率',
        value: 'paymentTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '計上日',
        value: 'paymentRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払予定日',
        value: 'paymentExpectedDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払方法',
        value: 'paymentElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '備考',
        value: 'paymentNote',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '更新日時',
        value: 'paymentUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
    ],
  },
] as const
