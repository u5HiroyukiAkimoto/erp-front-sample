import type { GetCreditApiResponse } from '@/stores/transactions/types/api'

export const useReportReceivedAmountsStore = defineStore(
  'reportReceivedAmounts',
  () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
    const { get } = useAuthenticatedFetch()

    // 工事に関連する入金データ
    const creditTransactions = ref<GetCreditApiResponse[]>([])

    // 工事に関連する入金データを取得
    const fetchCreditsByOrderId = async (orderId: string) => {
      try {
        // TODO: 実際のAPI実装時にコメントアウトを解除
        // creditTransactions.value = await get<GetCreditApiResponse[]>(
        //   '/v1/credits',
        //   {
        //     params: {
        //       'order-id': orderId,
        //     },
        //   }
        // )

        // 暫定対応：ダミーデータを使用
        console.log('暫定対応：ダミーデータを使用しています', { orderId })
        await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬

        // ダミーデータ
        creditTransactions.value = [
          {
            id: '1',
            department_id: 1,
            department_code: 'DEPT-001',
            department_name: '建築部',
            project_id: 1,
            project_code: 'PROJ-001',
            project_name: 'プロジェクトA',
            site_id: '1',
            order_id: parseInt(orderId),
            order_code: 'ORD-001',
            order_number: 'ORDER-001',
            order_name: '◯◯ビル新築工事',
            is_sb_related: false,
            supplier_id: 1,
            supplier_name: 'ABC建設株式会社',
            category_id: 1,
            category_code: 1001,
            category_name: '売上',
            credit_date: '2024-01-15',
            branch_code: 'BR-001',
            tax_category: 'TAXABLE_11' as const,
            tax_rate: 'STANDARD_10' as const,
            amount_pre_tax: 5000000,
            amount_with_tax: 5500000,
            interim_wip_received_with_tax: 1100000, // 未成受入相当額（税込）
            interim_wip_received_pre_tax: 1000000, // 未成受入相当額（税別）
            interim_completed_work_with_tax: 0,
            interim_completed_work_pre_tax: 0,
            cash_amount_with_tax: 5500000,
            cash_amount_pre_tax: 5000000,
            bill_amount_with_tax: 0,
            bill_amount_pre_tax: 0,
            qualified_business_number: 'T1234567890123',
            invoice_number: 'INV-001',
            invoice_date: '2024-01-10',
            recording_date: '2024-01-15',
            acceptance_date: '2024-01-10',
            expected_credit_date: '2024-01-15',
            invoice_type_id: 1,
            credit_method: 'CASH' as const,
            bill_issue_date: null,
            bill_site_days: null,
            bill_due_date: null,
            bill_ratio: null,
            employee_id: 1,
            employee_number: 1001,
            last_name: '田中',
            first_name: '太郎',
            email: 'tanaka@example.com',
            remarks: '初回着手金',
            created_at: '2024-01-15T10:00:00Z',
            updated_at: '2024-01-15T10:00:00Z',
            deleted_at: null,
          },
          {
            id: '2',
            department_id: 1,
            department_code: 'DEPT-001',
            department_name: '建築部',
            project_id: 1,
            project_code: 'PROJ-001',
            project_name: 'プロジェクトA',
            site_id: '1',
            order_id: parseInt(orderId),
            order_code: 'ORD-001',
            order_number: 'ORDER-001',
            order_name: '◯◯ビル新築工事',
            is_sb_related: false,
            supplier_id: 1,
            supplier_name: 'ABC建設株式会社',
            category_id: 1,
            category_code: 1001,
            category_name: '売上',
            credit_date: '2024-03-01',
            branch_code: 'BR-001',
            tax_category: 'TAXABLE_11' as const,
            tax_rate: 'STANDARD_10' as const,
            amount_pre_tax: 3000000,
            amount_with_tax: 3300000,
            interim_wip_received_with_tax: 3300000, // 全額が未成受入相当額
            interim_wip_received_pre_tax: 3000000,
            interim_completed_work_with_tax: 0,
            interim_completed_work_pre_tax: 0,
            cash_amount_with_tax: 3300000,
            cash_amount_pre_tax: 3000000,
            bill_amount_with_tax: 0,
            bill_amount_pre_tax: 0,
            qualified_business_number: 'T1234567890123',
            invoice_number: 'INV-002',
            invoice_date: '2024-02-25',
            recording_date: '2024-03-01',
            acceptance_date: '2024-02-28',
            expected_credit_date: '2024-03-01',
            invoice_type_id: 2,
            credit_method: 'CASH' as const,
            bill_issue_date: null,
            bill_site_days: null,
            bill_due_date: null,
            bill_ratio: null,
            employee_id: 1,
            employee_number: 1001,
            last_name: '田中',
            first_name: '太郎',
            email: 'tanaka@example.com',
            remarks: '中間金（進捗30%）',
            created_at: '2024-03-01T10:00:00Z',
            updated_at: '2024-03-01T10:00:00Z',
            deleted_at: null,
          },
        ] as GetCreditApiResponse[]
      } catch (error) {
        console.error('入金データの取得に失敗しました:', error)
        throw error
      }
    }

    // 未成受入金受領済み金額を計算（着手金+未成受入相当額）
    const receivedAmountsSummary = computed(() => {
      const summary = {
        totalReceivedAmount: 0, // 総受領済み金額（着手金+未成受入相当額）
        advancePayment: 0, // 着手金（初回入金として扱う）
        wipReceivedAmount: 0, // 未成受入相当額の合計
        detailedBreakdown: [] as Array<{
          id: string
          creditDate: string
          supplierName: string
          totalAmount: number
          advanceAmount: number // 着手金相当（初回入金の場合）
          wipReceivedWithTax: number // 未成受入相当額（税込）
          wipReceivedPreTax: number // 未成受入相当額（税別）
          isAdvancePayment: boolean // 着手金かどうか
        }>,
      }

      if (!creditTransactions.value.length) return summary

      // 入金日でソート（古い順）
      const sortedCredits = [...creditTransactions.value].sort(
        (a, b) =>
          new Date(a.credit_date).getTime() - new Date(b.credit_date).getTime()
      )

      sortedCredits.forEach((credit, index) => {
        const isFirstPayment = index === 0 // 初回入金を着手金として扱う
        const wipReceivedWithTax = credit.interim_wip_received_with_tax || 0
        const wipReceivedPreTax = credit.interim_wip_received_pre_tax || 0
        const totalCreditAmount = credit.amount_with_tax || 0

        // 着手金の計算：初回入金の場合は未成受入相当額を除いた金額
        const advanceAmount = isFirstPayment
          ? Math.max(0, totalCreditAmount - wipReceivedWithTax)
          : 0

        // 詳細内訳に追加
        summary.detailedBreakdown.push({
          id: credit.id,
          creditDate: credit.credit_date,
          supplierName: credit.supplier_name,
          totalAmount: totalCreditAmount,
          advanceAmount,
          wipReceivedWithTax,
          wipReceivedPreTax,
          isAdvancePayment: isFirstPayment,
        })

        // 合計値を更新
        summary.advancePayment += advanceAmount
        summary.wipReceivedAmount += wipReceivedWithTax
      })

      summary.totalReceivedAmount =
        summary.advancePayment + summary.wipReceivedAmount

      return summary
    })

    // ストアのリセット
    const resetStore = () => {
      creditTransactions.value = []
    }

    return {
      creditTransactions,
      receivedAmountsSummary,
      fetchCreditsByOrderId,
      resetStore,
    }
  }
)
