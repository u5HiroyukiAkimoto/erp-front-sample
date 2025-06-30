import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router' // APIが修正されたら使用予定
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
} from '~/stores/transactions/types/api'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

export const useOrderMergeTransactionStore = defineStore(
  'orderMergeTransaction',
  () => {
    // APIが修正中のためダミーデータを使用中につき、BASE_URLは一時的に未使用
    const runtimeConfig = useRuntimeConfig()

    const _BASE_URL = runtimeConfig.public.config.baseURL
    const sourceCredits = ref<GetCreditApiResponse[]>([])
    const sourceDebits = ref<GetDebitApiResponse[]>([])
    const targetCredits = ref<GetCreditApiResponse[]>([])
    const targetDebits = ref<GetDebitApiResponse[]>([])

    const selectedSourceTransactions = ref<TableItem['id'][]>([])

    const sourceOrder = computed(() => {
      return {
        id: sourceCredits.value[0]?.order_id || sourceDebits.value[0]?.order_id,
        code:
          sourceCredits.value[0]?.order_code ||
          sourceDebits.value[0]?.order_code,
        name:
          sourceCredits.value[0]?.order_name ||
          sourceDebits.value[0]?.order_name,
      }
    })

    const targetOrder = computed(() => {
      return {
        id: targetCredits.value[0]?.order_id || targetDebits.value[0]?.order_id,
        code:
          targetCredits.value[0]?.order_code ||
          targetDebits.value[0]?.order_code,
        name:
          targetCredits.value[0]?.order_name ||
          targetDebits.value[0]?.order_name,
      }
    })

    const fetchSourceTransactionsData = async (_query?: LocationQuery) => {
      // APIが修正中のためダミーデータで代用
      // const [creditsResponse, debitsResponse] = await Promise.all([
      //   $fetch<GetCreditApiResponse[]>('/v1/credits', {
      //     method: 'GET',
      //     baseURL: _BASE_URL,
      //     params: _query,
      //   }),
      //   $fetch<GetDebitApiResponse[]>('/v1/debits', {
      //     method: 'GET',
      //     baseURL: _BASE_URL,
      //     params: _query,
      //   }),
      // ])

      const creditsResponse: GetCreditApiResponse[] = [
        {
          id: '1',
          department_id: 1,
          department_code: '001',
          department_name: '建設部',
          project_id: 1,
          project_name: 'プロジェクトA',
          project_code: 'PROJ-A',
          order_id: 1001,
          order_code: 'ORD-2024-001',
          order_name: '東京オフィス建設プロジェクト',
          is_sb_related: false,
          site_id: 1,
          site_code: 'SITE-001',
          supplier_id: 1,
          supplier_name: '山田建設株式会社',
          category_id: 1,
          category_code: 1001,
          category_name: '建設工事費',
          credit_date: '2024-06-01',
          order_number: 'ORDER-001',
          branch_code: '001',
          amount_pre_tax: 1000000,
          amount_with_tax: 1100000,
          tax_category: 'TAXABLE_11',
          tax_rate: 'STANDARD_10',
          qualified_business_number: 'T1234567890123',
          invoice_number: 'INV-001',
          invoice_date: '2024-05-25',
          acceptance_date: '2024-05-30',
          recording_date: '2024-06-01',
          expected_credit_date: '2024-06-15',
          invoice_type: 'INITIAL',
          credit_method: 'CASH',
          bill_issue_date: null,
          bill_site_days: null,
          bill_due_date: null,
          bill_ratio: null,
          remarks: null,
          employee_id: 1,
          employee_number: 1001,
          last_name: '田中',
          first_name: '太郎',
          email: 'tanaka@example.com',
          created_at: '2024-06-01T09:00:00Z',
          updated_at: '2024-06-01T09:00:00Z',
          deleted_at: null,
        },
        {
          id: '2',
          department_id: 1,
          department_code: '001',
          department_name: '建設部',
          project_id: 1,
          project_name: 'プロジェクトA',
          project_code: 'PROJ-A',
          order_id: 1001,
          order_code: 'ORD-2024-001',
          order_name: '東京オフィス建設プロジェクト',
          is_sb_related: false,
          site_id: 1,
          site_code: 'SITE-001',
          supplier_id: 2,
          supplier_name: '田中電気工事',
          category_id: 2,
          category_code: 1002,
          category_name: '電気工事費',
          credit_date: '2024-06-05',
          order_number: 'ORDER-002',
          branch_code: '002',
          amount_pre_tax: 500000,
          amount_with_tax: 550000,
          tax_category: 'TAXABLE_11',
          tax_rate: 'STANDARD_10',
          qualified_business_number: 'T2345678901234',
          invoice_number: 'INV-002',
          invoice_date: '2024-05-30',
          acceptance_date: '2024-06-03',
          recording_date: '2024-06-05',
          expected_credit_date: '2024-06-20',
          invoice_type: 'INTERIM',
          credit_method: 'CASH',
          bill_issue_date: null,
          bill_site_days: null,
          bill_due_date: null,
          bill_ratio: null,
          remarks: null,
          employee_id: 1,
          employee_number: 1001,
          last_name: '田中',
          first_name: '太郎',
          email: 'tanaka@example.com',
          created_at: '2024-06-05T10:30:00Z',
          updated_at: '2024-06-05T10:30:00Z',
          deleted_at: null,
        },
      ]

      const debitsResponse: GetDebitApiResponse[] = [
        {
          id: '1',
          department_id: 1,
          department_code: 1,
          department_name: '建設部',
          project_id: 1,
          project_name: 'プロジェクトA',
          project_code: 'PROJ-A',
          order_id: 1001,
          order_name: '東京オフィス建設プロジェクト',
          order_code: 'ORD-2024-001',
          is_sb_related: false,
          site_id: 1,
          site_code: 'SITE-001',
          supplier_id: 3,
          supplier_name: '佐藤資材株式会社',
          category_id: 3,
          category_code: 2001,
          category_name: '資材費',
          order_number: 'ORDER-003',
          debit_date: '2024-06-03',
          amount_pre_tax: 300000,
          amount_with_tax: 330000,
          tax_category: 'TAXABLE_31',
          tax_rate: 'STANDARD_10',
          qualified_business_number: 'T3456789012345',
          invoice_issue_date: '2024-05-28',
          invoice_number: 'INV-003',
          recording_date: '2024-06-03',
          expected_debit_date: '2024-06-10',
          debit_method: 'CASH',
          bill_issue_date: '',
          bill_site_days: 0,
          bill_due_date: '',
          bill_ratio: 0,
          remarks: '',
          employee_id: 1,
          employee_number: 1001,
          last_name: '田中',
          first_name: '太郎',
          email: 'tanaka@example.com',
          created_at: '2024-06-03T14:15:00Z',
          updated_at: '2024-06-03T14:15:00Z',
          deleted_at: null,
        },
      ]

      sourceCredits.value = creditsResponse
      sourceDebits.value = debitsResponse
    }

    const fetchTargetTransactionsData = async (_query?: LocationQuery) => {
      // APIが修正中のためダミーデータで代用
      // const [creditsResponse, debitsResponse] = await Promise.all([
      //   $fetch<GetCreditApiResponse[]>('/v1/credits', {
      //     method: 'GET',
      //     baseURL: _BASE_URL,
      //     params: _query,
      //   }),
      //   $fetch<GetDebitApiResponse[]>('/v1/debits', {
      //     method: 'GET',
      //     baseURL: _BASE_URL,
      //     params: _query,
      //   }),
      // ])

      const creditsResponse: GetCreditApiResponse[] = [
        {
          id: '10',
          department_id: 2,
          department_code: '002',
          department_name: '設計部',
          project_id: 2,
          project_name: 'プロジェクトB',
          project_code: 'PROJ-B',
          order_id: 2001,
          order_code: 'ORD-2024-002',
          order_name: '大阪支店リノベーション工事',
          is_sb_related: true,
          site_id: 2,
          site_code: 'SITE-002',
          supplier_id: 10,
          supplier_name: '関西建築株式会社',
          category_id: 10,
          category_code: 2001,
          category_name: 'リノベーション工事費',
          credit_date: '2024-06-10',
          order_number: 'ORDER-010',
          branch_code: '010',
          amount_pre_tax: 2000000,
          amount_with_tax: 2200000,
          tax_category: 'TAXABLE_11',
          tax_rate: 'STANDARD_10',
          qualified_business_number: 'T5678901234567',
          invoice_number: 'INV-010',
          invoice_date: '2024-06-05',
          acceptance_date: '2024-06-08',
          recording_date: '2024-06-10',
          expected_credit_date: '2024-06-25',
          invoice_type: 'FINAL',
          credit_method: 'CASH',
          bill_issue_date: null,
          bill_site_days: null,
          bill_due_date: null,
          bill_ratio: null,
          remarks: null,
          employee_id: 2,
          employee_number: 2001,
          last_name: '佐藤',
          first_name: '花子',
          email: 'sato@example.com',
          created_at: '2024-06-10T09:00:00Z',
          updated_at: '2024-06-10T09:00:00Z',
          deleted_at: null,
        },
      ]

      const debitsResponse: GetDebitApiResponse[] = [
        {
          id: '10',
          department_id: 2,
          department_code: 2,
          department_name: '設計部',
          project_id: 2,
          project_name: 'プロジェクトB',
          project_code: 'PROJ-B',
          order_id: 2001,
          order_name: '大阪支店リノベーション工事',
          order_code: 'ORD-2024-002',
          is_sb_related: true,
          site_id: 2,
          site_code: 'SITE-002',
          supplier_id: 20,
          supplier_name: '関西資材有限会社',
          category_id: 20,
          category_code: 3001,
          category_name: '内装材費',
          order_number: 'ORDER-020',
          debit_date: '2024-06-08',
          amount_pre_tax: 800000,
          amount_with_tax: 880000,
          tax_category: 'TAXABLE_31',
          tax_rate: 'STANDARD_10',
          qualified_business_number: 'T6789012345678',
          invoice_issue_date: '2024-06-03',
          invoice_number: 'INV-020',
          recording_date: '2024-06-08',
          expected_debit_date: '2024-06-15',
          debit_method: 'CASH',
          bill_issue_date: '',
          bill_site_days: 0,
          bill_due_date: '',
          bill_ratio: 0,
          remarks: '',
          employee_id: 2,
          employee_number: 2001,
          last_name: '佐藤',
          first_name: '花子',
          email: 'sato@example.com',
          created_at: '2024-06-08T11:30:00Z',
          updated_at: '2024-06-08T11:30:00Z',
          deleted_at: null,
        },
      ]

      targetCredits.value = creditsResponse
      targetDebits.value = debitsResponse
    }

    // 共通のユーティリティ関数
    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return '-'

      const d = dayjs(dateString, 'YYYY-MM-DD')
      if (!d.isValid()) return '-'

      return d.format('YYYY/MM/DD')
    }

    // トランザクションデータを統合し、整形する関数
    const processTransactions = (
      credits: GetCreditApiResponse[],
      debits: GetDebitApiResponse[]
    ): TableItem[] => {
      const combined = [
        ...credits.map((c) => ({
          id: `credit_${c.id}`,
          dbId: c.id,
          type: '入金' as const,
          department: c.department_name,
          project: c.project_name,
          siteId: String(c.site_id),
          orderId: String(c.order_id),
          code: c.order_code,
          constructionName: c.order_name,
          supplierName: c.supplier_name,
          invoiceAmountPreTax: c.amount_pre_tax,
          recordingDate: formatDate(c.recording_date),
          createdAt: c.created_at, // ソート用のキー
          isOffsetRecord: c.is_offset_record || false, // 相殺レコードフラグを追加
        })),
        ...debits.map((d) => ({
          id: `debit_${d.id}`,
          dbId: d.id,
          type: '出金' as const,
          department: d.department_name,
          project: d.project_name,
          siteId: String(d.site_id),
          orderId: String(d.order_id),
          code: d.order_code,
          constructionName: d.order_name,
          supplierName: d.supplier_name,
          invoiceAmountPreTax: d.amount_pre_tax,
          recordingDate: formatDate(d.recording_date),
          createdAt: d.created_at, // ソート用のキー
          isOffsetRecord: d.is_offset_record || false, // 相殺レコードフラグを追加
        })),
      ]
      // 作成日（降順）でソート
      return combined.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }

    const processedSourceTransactions = computed<TableItem[]>(() =>
      processTransactions(sourceCredits.value, sourceDebits.value)
    )

    const processedTargetTransactions = computed<TableItem[]>(() =>
      processTransactions(targetCredits.value, targetDebits.value)
    )

    // 相殺レコードを作成する関数
    const createOffsetRecords = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[]
    ) => {
      const offsetCredits: GetCreditApiResponse[] = selectedCredits.map(
        (credit) => ({
          ...credit,
          id: `${credit.id}_${Date.now()}`, // 一意なIDを生成
          amount_pre_tax: -credit.amount_pre_tax, // マイナス計上
          created_at: new Date().toISOString(), // 最新の作成日時
          is_offset_record: true, // 相殺レコードフラグを設定
        })
      )

      const offsetDebits: GetDebitApiResponse[] = selectedDebits.map(
        (debit) => ({
          ...debit,
          id: `${debit.id}_${Date.now()}`, // 一意なIDを生成
          amount_pre_tax: -debit.amount_pre_tax, // マイナス計上
          created_at: new Date().toISOString(), // 最新の作成日時
          is_offset_record: true, // 相殺レコードフラグを設定
        })
      )

      return { offsetCredits, offsetDebits }
    }

    // 選択されたトランザクションをターゲットに移動する関数
    const moveTransactionsToTarget = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[]
    ) => {
      const targetOrderId = targetOrder.value.id
      const targetOrderCode = targetOrder.value.code
      const targetOrderName = targetOrder.value.name

      const movedCredits = selectedCredits.map((credit) => ({
        ...credit,
        order_id: targetOrderId,
        order_code: targetOrderCode,
        order_name: targetOrderName,
      }))

      const movedDebits = selectedDebits.map((debit) => ({
        ...debit,
        order_id: targetOrderId,
        order_code: targetOrderCode,
        order_name: targetOrderName,
      }))

      // ターゲットに移動したトランザクションを追加
      targetCredits.value = [...targetCredits.value, ...movedCredits]
      targetDebits.value = [...targetDebits.value, ...movedDebits]
    }

    // ソースのデータを更新する関数
    const updateSourceWithOffsets = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[],
      offsetCredits: GetCreditApiResponse[],
      offsetDebits: GetDebitApiResponse[]
    ) => {
      // ソースから選択されたトランザクションを削除し、相殺レコードを先頭に追加
      sourceCredits.value = [
        ...offsetCredits,
        ...sourceCredits.value.filter(
          (c) => !selectedCredits.some((sc) => sc.id === c.id)
        ),
      ]
      sourceDebits.value = [
        ...offsetDebits,
        ...sourceDebits.value.filter(
          (d) => !selectedDebits.some((sd) => sd.id === d.id)
        ),
      ]
    }

    const moveToTargetOrders = () => {
      const selectedIds = selectedSourceTransactions.value
      if (selectedIds.length === 0) return

      // 選択されたトランザクションを特定
      const selectedCredits: GetCreditApiResponse[] = []
      const selectedDebits: GetDebitApiResponse[] = []

      selectedIds.forEach((id) => {
        if (id.startsWith('credit_')) {
          const creditId = id.replace('credit_', '')
          const credit = sourceCredits.value.find(
            (c) => String(c.id) === creditId
          )
          if (credit) {
            selectedCredits.push(credit)
          }
        } else if (id.startsWith('debit_')) {
          const debitId = id.replace('debit_', '')
          const debit = sourceDebits.value.find((d) => String(d.id) === debitId)
          if (debit) {
            selectedDebits.push(debit)
          }
        }
      })

      // 1. 相殺レコードを作成
      const { offsetCredits, offsetDebits } = createOffsetRecords(
        selectedCredits,
        selectedDebits
      )

      // 2. ターゲットに移動
      moveTransactionsToTarget(selectedCredits, selectedDebits)

      // 3. ソースを更新
      updateSourceWithOffsets(
        selectedCredits,
        selectedDebits,
        offsetCredits,
        offsetDebits
      )

      // 4. 選択状態をクリア
      selectedSourceTransactions.value = []
    }

    /**
     * Source側：相殺レコードを除外したデータ（実際のトランザクションのみ）
     * DB保存時に相殺レコードを除外するための計算プロパティ
     */
    const processedTargetCreditsWithOffset = computed<TableItem[]>(() => {
      return processedTargetTransactions.value.filter(
        (item) => item.type === '入金'
      )
    })
    const processedTargetDebitsWithOffset = computed<TableItem[]>(() => {
      return processedTargetTransactions.value.filter(
        (item) => item.type === '出金'
      )
    })

    const sourceCreditsForSave = computed(() =>
      processedTargetCreditsWithOffset.value.filter(
        (credit) => !credit.isOffsetRecord
      )
    )
    const sourceDebitsForSave = computed(() =>
      processedTargetDebitsWithOffset.value.filter(
        (debit) => !debit.isOffsetRecord
      )
    )

    return {
      sourceOrder,
      targetOrder,
      moveToTargetOrders,
      processedSourceTransactions,
      processedTargetTransactions,
      selectedSourceTransactions,
      fetchSourceTransactionsData,
      fetchTargetTransactionsData,
      sourceCreditsForSave,
      sourceDebitsForSave,
    }
  }
)
