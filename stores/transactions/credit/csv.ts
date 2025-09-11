import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

export const useCreditCsvStore = defineStore('creditCsv', () => {
  const completeItems = ref<TransactionCreditFormData[]>([])

  const {
    mapInvoiceTypeId,
    mapTaxCategoryFromNumber,
    mapTaxRateFromNumber,
    mapCsvCreditMethodToNumbers,
  } = useTransactionMappers()

  const convertApiRecordToFormData = (
    r: CreditCsvTargetRecord
  ): TransactionCreditFormData => {
    return {
      orderNumber: String(r.order_number),
      orderId: r.order_id,
      orderCode: r.order_code,
      branchCode: r.branch_code,
      supplierId: r.supplier_id,
      supplierName: r.supplier_name,
      constructionName: r.order_name,
      taxCategory: mapTaxCategoryFromNumber(r.tax_category),
      taxRate: mapTaxRateFromNumber(r.tax_rate),
      amountPreTax: r.amount_pre_tax,
      amountWithTax: r.amount_with_tax,
      interimWipReceivedWithTax: r.interim_wip_received_with_tax,
      interimWipReceivedPreTax: r.interim_wip_received_pre_tax,
      interimCompletedWorkWithTax: r.interim_completed_work_with_tax,
      interimCompletedWorkPreTax: r.interim_completed_work_pre_tax,
      creditDate: r.credit_date ?? '',
      qualifiedBusinessNumber: r.qualified_business_number,
      invoiceNumber: String(r.invoice_number),
      invoiceDate: r.invoice_date,
      recordingDate: r.recording_date,
      invoiceTypeId: mapInvoiceTypeId(r.invoice_type),
      categoryId: r.category_id,
      paymentMethod: mapCsvCreditMethodToNumbers(r.credit_method),
      cashAmountWithTax: r.cash_amount_with_tax,
      cashAmountPreTax: r.cash_amount_pre_tax,
      billAmountWithTax: r.bill_amount_with_tax,
      billAmountPreTax: r.bill_amount_pre_tax,
      billIssueDate: r.bill_issue_date ?? '',
      siteData: r.bill_site_days,
      billDueDate: r.bill_due_date ?? '',
      billRatio: r.bill_ratio ?? 0,
      billCreditConfirmationDate: r.bill_credit_date ?? '',
      acceptanceDate: r.acceptance_date,
      expectedCreditDate: r.expected_credit_date ?? '',
      remarks: r.remarks ?? '',
    }
  }

  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/credit/csv/jobs/upload-url',
      payload
    )
    return {
      url: response.url,
      jobId: response.job_id,
    }
  }

  // completeItems 更新
  const getUploadTargetRecords = async (jobId: string) => {
    const response = await get<GetCreditCsvJobResultResponse>(
      `/v1/credit/csv/jobs/${jobId}/result`
    )

    // target_records を camelCase に変換して completeItems にセット
    if (response.target_records && Array.isArray(response.target_records)) {
      const converted = response.target_records.map(convertApiRecordToFormData)
      completeItems.value = converted
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetCreditCsvJobResultResponse>(
      `/v1/credit/csv/jobs/${jobId}/result`
    )
    return {
      jobId: response.job_id,
      status: response.status,
      errorDetail: response.error_detail,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  return {
    completeItems,
    getUploadUrl,
    getUploadTargetRecords,
    getUploadResult,
  }
})
