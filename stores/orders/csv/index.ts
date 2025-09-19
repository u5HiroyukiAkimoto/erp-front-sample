import type { GetCsvUrlRequest } from '~/stores/orders/types/job.ts'
import { useCreditCategory } from '~/composables/transactions/use-credit-category'

export const useCreditCsvStore = defineStore('creditCsv', () => {
  const completeItems = ref<CreditCsvCompletedData[]>([])
  const resetState = () => {
    completeItems.value = []
  }
  const { convertCreditCategoryToNumbers } = useCreditCategory()

  const convertApiRecordToFormData = (
    r: CreditCsvTargetRecord
  ): Omit<CreditCsvCompletedData, 'id'> => {
    const creditMethod = convertCreditCategoryToNumbers(r.credit_method)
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
      branchCode: r.branch_code,
      amountPreTax: r.amount_pre_tax,
      amountWithTax: r.amount_with_tax,
      interimWipReceivedWithTax: r.interim_wip_received_with_tax,
      interimWipReceivedPreTax: r.interim_wip_received_pre_tax,
      interimCompletedWorkWithTax: r.interim_completed_work_with_tax,
      interimCompletedWorkPreTax: r.interim_completed_work_pre_tax,
      taxCategory: r.tax_category,
      taxRate: r.tax_rate,
      taxCode: r.tax_code,
      qualifiedBusinessNumber: r.qualified_business_number,
      invoiceDate: r.invoice_date,
      invoiceNumber: r.invoice_number,
      acceptanceDate: r.acceptance_date,
      recordingDate: r.recording_date,
      creditDate: r.credit_date,
      expectedCreditDate: r.expected_credit_date,
      invoiceType: r.invoice_type,
      creditMethod,
      cashAmountWithTax: r.cash_amount_with_tax,
      cashAmountPreTax: r.cash_amount_pre_tax,
      billAmountWithTax: r.bill_amount_with_tax,
      billAmountPreTax: r.bill_amount_pre_tax,
      billIssueDate: r.bill_issue_date,
      billSiteDays: r.bill_site_days,
      billDueDate: r.bill_due_date,
      billRatio: r.bill_ratio,
      billCreditDate: r.bill_credit_date,
      employeeId: r.employee_id,
      employeeNumber: r.employee_number,
      employeeLastName: r.employee_last_name,
      employeeFirstName: r.employee_first_name,
      email: r.email,
      remarks: r.remarks,
    }
  }

  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/orders/csv/jobs/upload-url',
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
      `/v1/orders/csv/jobs/${jobId}/result`
    )

    // target_records を camelCase に変換して completeItems にセット
    if (response.target_records && Array.isArray(response.target_records)) {
      const converted = response.target_records.map(convertApiRecordToFormData)
      // フロント側で連番の id を明示的に割り当てる
      // 変換後のオブジェクトを直接構築して id を必ず含めることで警告を回避
      completeItems.value = converted.map((item, idx) => {
        const withId: CreditCsvCompletedData = {
          id: idx + 1,
          ...item,
        }
        return withId
      })
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetCreditCsvJobResultResponse>(
      `/v1/credits/csv/jobs/${jobId}/result`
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
