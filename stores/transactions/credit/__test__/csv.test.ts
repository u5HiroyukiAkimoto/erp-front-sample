import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCreditCsvStore } from '../csv'

import { CASH_NUM } from '~/constants/transactions/form'

// mock useCreditCategory
const mockConvertCreditCategoryToNumbers = vi.fn()
vi.mock('~/composables/transactions/use-credit-category', () => ({
  useCreditCategory: () => ({
    convertCreditCategoryToNumbers: mockConvertCreditCategoryToNumbers,
  }),
}))

// mock useAuthenticatedFetch
const mockGet = vi.fn()
const mockPost = vi.fn()
vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => ({
    get: mockGet,
    post: mockPost,
  }),
}))

describe('creditCsv store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('convertApiRecordToFormData converts fields and uses credit category converter', () => {
    // prepare mock converter
    mockConvertCreditCategoryToNumbers.mockReturnValue([CASH_NUM])

    const store = useCreditCsvStore()

    const apiRecord = {
      supplier_id: '100',
      supplier_name: 'Supplier A',
      order_id: '200',
      order_code: 'OC-1',
      order_name: 'Order 1',
      category_id: 1,
      category_code: 'CAT-1',
      category_name: 'Category',
      order_number: 'ON-1',
      branch_code: 'BR-1',
      amount_pre_tax: 1000,
      amount_with_tax: 1100,
      interim_wip_received_with_tax: null,
      interim_wip_received_pre_tax: null,
      interim_completed_work_with_tax: null,
      interim_completed_work_pre_tax: null,
      tax_category: 'TAXABLE_11',
      tax_rate: 'STANDARD_10',
      tax_code: null,
      qualified_business_number: null,
      invoice_date: '2024-01-01',
      invoice_number: 'INV-1',
      acceptance_date: '2024-01-02',
      recording_date: '2024-01-03',
      credit_date: '2024-01-04',
      expected_credit_date: '2024-01-05',
      invoice_type: 1,
      credit_method: 'CASH',
      cash_amount_with_tax: 500,
      cash_amount_pre_tax: 455,
      bill_amount_with_tax: 600,
      bill_amount_pre_tax: 545,
      bill_issue_date: '2024-01-06',
      bill_site_days: 30,
      bill_due_date: '2024-02-05',
      bill_ratio: 50,
      bill_credit_date: '2024-02-06',
      employee_id: '10',
      employee_number: 'E-1',
      employee_last_name: 'Yamada',
      employee_first_name: 'Taro',
      email: 'a@example.com',
      remarks: 'remark',
    }

    // call internal converter via public method getUploadTargetRecords mock flow
    // but we can directly test by invoking the private conversion through
    // temporarily calling the store's method that uses it by mocking get response
    mockGet.mockResolvedValue({ target_records: [apiRecord] })

    return store.getUploadTargetRecords('job-1').then(() => {
      expect(mockConvertCreditCategoryToNumbers).toHaveBeenCalledWith('CASH')
      expect(store.completeItems.length).toBe(1)
      const item = store.completeItems[0]
      expect(item.supplierId).toBe('100')
      expect(item.supplierName).toBe('Supplier A')
      expect(item.orderId).toBe('200')
      expect(item.creditMethod).toEqual([CASH_NUM])
      // id が付与されている
      expect(item.id).toBe(1)
    })
  })

  it('getUploadResult returns job summary from API', async () => {
    const mockResponse = {
      job_id: 'job-1',
      status: 'processing',
      error_detail: null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T01:00:00Z',
    }
    mockGet.mockResolvedValue(mockResponse)

    const store = useCreditCsvStore()
    const res = await store.getUploadResult('job-1')

    expect(mockGet).toHaveBeenCalledWith('/v1/credits/csv/jobs/job-1/result')
    expect(res.jobId).toBe('job-1')
    expect(res.status).toBe('processing')
    expect(res.errorDetail).toBeNull()
  })

  it('getUploadUrl posts and returns url and jobId', async () => {
    mockPost.mockResolvedValue({ url: 'https://upload', job_id: 'job-1' })
    const store = useCreditCsvStore()
    const res = await store.getUploadUrl('file.csv')
    expect(mockPost).toHaveBeenCalledWith('/v1/credits/csv/jobs/upload-url', {
      file_name: 'file.csv',
    })
    expect(res.url).toBe('https://upload')
    expect(res.jobId).toBe('job-1')
  })
})
