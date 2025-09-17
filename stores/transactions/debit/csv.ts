import { useDebitCategory } from '~/composables/transactions/use-debit-category'

export const useDebitCsvStore = defineStore('debitCsv', () => {
  const completeItems = ref<DebitCsvCompletedData[]>([])
  const resetState = () => {
    completeItems.value = []
  }
  const { convertDebitCategoryToNumbers } = useDebitCategory()

  const convertApiRecordToFormData = (
    r: DebitCsvTargetRecord
  ): Omit<DebitCsvCompletedData, 'id'> => {
    const debitMethod = convertDebitCategoryToNumbers(r.debit_method)
    return {
      supplierId: r.supplier_id,
      supplierName: r.supplier_name,
      orderId: r.order_id,
      orderCode: r.order_code,
      orderName: r.order_name,
      categoryId: r.category_id,
      categoryCode: r.category_code,
      categoryName: r.category_name,
      orderNumber: r.order_number,
      amountPreTax: r.amount_pre_tax,
      amountWithTax: r.amount_with_tax,
      taxCategory: r.tax_category,
      taxRate: r.tax_rate,
      taxCode: r.tax_code,
      qualifiedBusinessNumber: r.qualified_business_number,
      invoiceIssueDate: r.invoice_issue_date,
      invoiceNumber: r.invoice_number,
      recordingDate: r.recording_date,
      debitDate: r.debit_date,
      expectedDebitDate: r.expected_debit_date,
      debitMethod,
      billIssueDate: r.bill_issue_date,
      billSiteDays: r.bill_site_days,
      billDueDate: r.bill_due_date,
      billRatio: r.bill_ratio,
      employeeId: r.employee_id,
      employeeLastName: r.employee_last_name,
      employeeFirstName: r.employee_first_name,
      remarks: r.remarks,
    }
  }

  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/debits/csv/jobs/upload-url',
      payload
    )
    return {
      url: response.url,
      jobId: response.job_id,
    }
  }

  // completeItems 更新
  const getUploadTargetRecords = async (jobId: string) => {
    const response = await get<GetDebitCsvJobResultResponse>(
      `/v1/debits/csv/jobs/${jobId}/result`
    )

    if (response.target_records && Array.isArray(response.target_records)) {
      const converted = response.target_records.map(convertApiRecordToFormData)
      completeItems.value = converted.map((item, idx) => {
        const withId: DebitCsvCompletedData = {
          id: idx + 1,
          ...item,
        }
        return withId
      })
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetDebitCsvJobResultResponse>(
      `/v1/debits/csv/jobs/${jobId}/result`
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
    resetState,
    getUploadUrl,
    getUploadTargetRecords,
    getUploadResult,
  }
})
