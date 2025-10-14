import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'

export type CsvHeader = {
  title: string
  value?: keyof TransactionsTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '入/出', value: 'type' },
  { title: '部門ID', value: 'departmentCode' },
  { title: '部門名', value: 'department' },
  { title: 'プロジェクト名', value: 'project' },
  { title: 'プロジェクトID', value: 'projectCode' },
  { title: 'オーダーID/物件ID', value: 'code' },
  { title: '工事名', value: 'constructionName' },
  { title: 'サイトID', value: 'siteId' },
  {
    title: '入金情報',
    children: [
      { title: '注文書番号', value: 'creditOrderNumber' },
      { title: '取引先 ID', value: 'creditSupplierId' },
      { title: '取引先名', value: 'creditSupplierName' },
      { title: '科目 ID', value: 'creditCategoryId' },
      { title: '科目コード', value: 'creditCategoryCode' },
      { title: '科目名', value: 'creditCategoryName' },
      { title: 'SB関連工事か否か', value: 'creditIsSbRelated' },
      { title: '適格事業者番号', value: 'creditQualifiedBusinessNumber' },
      { title: '金額(税別)', value: 'creditInvoiceAmountPreTax' },
      { title: '金額(税込)', value: 'creditInvoiceAmountWithTax' },
      {
        title: '中間金内 未成受入相当額（税込）',
        value: 'creditInterimWipReceivedWithTax',
      },
      {
        title: '中間金内 未成受入相当額（税別）',
        value: 'creditInterimWipReceivedPreTax',
      },
      {
        title: '中間金内 完成出来高相当額（税込）',
        value: 'creditInterimCompletedWorkWithTax',
      },
      {
        title: '中間金内 完成出来高相当額（税別）',
        value: 'creditInterimCompletedWorkPreTax',
      },
      { title: '現金振込額（税込）', value: 'creditCashAmountWithTax' },
      { title: '現金振込額（税別）', value: 'creditCashAmountPreTax' },
      {
        title: 'でんさい/手形 振込額（税込）',
        value: 'creditBillAmountWithTax',
      },
      {
        title: 'でんさい/手形 振込額（税別）',
        value: 'creditBillAmountPreTax',
      },

      { title: '課税/非課税', value: 'creditTaxCategory' },
      { title: '税率', value: 'creditTaxRate' },

      // コードとして出力する以下2項目
      { title: '課税区分', value: 'creditTaxCategory' },
      { title: '税区分', value: 'creditTaxRate' },

      { title: '計上日 (YYYY-MM-DD)', value: 'creditRecordingDate' },
      { title: '請求書発行日 (YYYY-MM-DD)', value: 'creditInvoiceDate' },
      { title: '請求書番号', value: 'creditInvoiceNumber' },
      { title: '請求書種類', value: 'creditInvoiceTypeId' },
      { title: '枝番', value: 'creditBranchCode' },
      { title: '検収日 (YYYY-MM-DD)', value: 'creditAcceptanceDate' },
      { title: '入金日 (YYYY-MM-DD)', value: 'creditExecutedPaymentDate' },
      {
        title: '現金入金予定日 (YYYY-MM-DD)',
        value: 'creditExpectedPaymentDate',
      },
      { title: '入金方法', value: 'creditElectronicBill' },
      { title: '手形発生日 (YYYY-MM-DD)', value: 'creditBillIssueDate' },
      { title: 'サイト日数(手形の場合)', value: 'creditBillSiteDays' },
      { title: '手形期日 (YYYY-MM-DD)', value: 'creditBillDueDate' },
      { title: '手形比率', value: 'creditBillRatio' },

      { title: '社員名 姓', value: 'creditLastName' },
      { title: '社員名 名', value: 'creditFirstName' },

      { title: '備考', value: 'creditNote' },
      { title: '更新日時', value: 'creditUpdatedAt' },
    ],
  },
  {
    title: '出金情報',
    children: [
      { title: '注文書番号', value: 'paymentOrderNumber' },
      { title: '取引先名', value: 'paymentSupplierName' },
      { title: '取引先 ID', value: 'paymentSupplierId' },
      { title: '科目 ID', value: 'paymentCategoryId' },
      { title: '科目コード', value: 'paymentCategoryCode' },
      { title: '科目名', value: 'paymentCategoryName' },
      { title: 'SB関連工事か否か', value: 'paymentIsSbRelated' },
      { title: '適格事業者番号', value: 'paymentQualifiedBusinessNumber' },
      { title: '金額(税別)', value: 'paymentAmountPreTax' },
      { title: '金額(税込)', value: 'paymentAmountWithTax' },

      { title: '課税/非課税', value: 'paymentTaxCategory' },
      { title: '税率', value: 'paymentTaxRate' },

      // コードとして出力する以下2項目
      { title: '課税区分', value: 'paymentTaxCategory' },
      { title: '税区分', value: 'paymentTaxRate' },

      { title: '計上日', value: 'paymentRecordingDate' },
      { title: '請求書発行日', value: 'paymentInvoiceIssueDate' },
      { title: '請求書番号', value: 'paymentInvoiceNumber' },
      { title: '出金予定日', value: 'paymentExpectedDate' },
      { title: '発生日', value: 'paymentBillIssueDate' },
      { title: 'サイト日数(手形の場合)', value: 'paymentBillSiteDays' },
      { title: '手形期日', value: 'paymentBillDueDate' },
      { title: '手形比率', value: 'paymentBillRatio' },
      { title: '社員名 姓', value: 'paymentLastName' },
      { title: '社員名 名', value: 'paymentFirstName' },
      { title: '備考', value: 'paymentNote' },
      { title: '更新日時', value: 'paymentUpdatedAt' },
    ],
  },
] as const
