import type { ConstructionFinancialDetailApi } from '@/stores/reports/edit/types/api'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'
import type { UnpaidFormData } from '@/components/containers/reports/edit/unpaid/types'

export const useUnpaidEditStore = defineStore('unpaidEdit', () => {
  // TODO: 実際のAPI実装時にコメントアウトを解除
  // const { get, put } = useAuthenticatedFetch()

  const transformApiResponse = (
    apiData: ConstructionFinancialDetailApi
  ): ConstructionFinancialData => {
    return {
      id: apiData.id,
      orderId: apiData.order_id,
      salesAmount: apiData.sales_amount,
      outsourcingCost: apiData.outsourcing_cost,
      outsourcingCumulative: apiData.outsourcing_cumulative,
      outsourcingUnpaid: apiData.outsourcing_unpaid,
      materialCost: apiData.material_cost,
      materialCumulative: apiData.material_cumulative,
      materialUnpaid: apiData.material_unpaid,
      recordingDate: apiData.recording_date,
      profitMargin: apiData.profit_margin,
      isDone: apiData.is_done,
      remarks: apiData.remarks,
      createdAt: apiData.created_at,
      updatedAt: apiData.updated_at,
    }
  }

  // 暫定対応用のダミーデータ（APIレスポンス形式）
  const dummyApiData: ConstructionFinancialDetailApi = {
    id: 1,
    order_id: 12,
    sales_amount: 1000000,
    outsourcing_cost: 200000,
    outsourcing_cumulative: 500000,
    outsourcing_unpaid: 50000,
    material_cost: 150000,
    material_cumulative: 300000,
    material_unpaid: 30000,
    recording_date: '2025-06-27',
    profit_margin: 350000,
    is_done: false,
    remarks: '未払処理前のダミーデータ',
    created_at: '2025-06-27T12:41:25',
    updated_at: '2025-06-27T12:41:25',
  }

  // 完成未成工事の詳細データ
  const constructionFinancialDetail = ref<ConstructionFinancialData | null>(
    null
  )

  // 未払処理フォームデータ
  const unpaidForm = ref<UnpaidFormData>({
    items: [],
  })

  /**
   * 指定された完成未成工事の詳細を取得
   */
  const fetchConstructionFinancialDetail = async (
    constructionFinancialId: string
  ) => {
    // TODO: 実際のAPI実装時にコメントアウトを解除
    console.log(
      '暫定対応：ダミーデータを使用しています',
      constructionFinancialId
    )

    // 暫定対応：ダミーデータを使用
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬
    const apiResponse = { ...dummyApiData }
    const response = transformApiResponse(apiResponse)

    /* TODO: 実際のAPI実装時にコメントアウトを解除
      const apiResponse = await get<ConstructionFinancialDetailApi>(
        `/construction-financials/${constructionFinancialId}`
      )
      const response = transformApiResponse(apiResponse)
      */

    constructionFinancialDetail.value = response

    // フォームに既存の未払い項目をセット（もしあれば）
    if (response) {
      unpaidForm.value = {
        items: [],
      }
    }

    return response
  }

  /**
   * 未払処理の保存
   */
  const updateUnpaid = async (constructionFinancialId: string) => {
    // TODO: 実際のAPI実装時にコメントアウトを解除
    console.log('未払処理API呼び出し（暫定対応）:', {
      constructionFinancialId,
      data: unpaidForm.value,
    })

    // 暫定対応：ダミーレスポンス
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬
    const updatedApiData: ConstructionFinancialDetailApi = {
      ...dummyApiData,
      // 未払い項目の合計を計算して反映
      material_unpaid: unpaidForm.value.items
        .filter((item) => item.category === 'material')
        .reduce((sum, item) => sum + item.amount, 0),
      outsourcing_unpaid: unpaidForm.value.items
        .filter((item) => item.category === 'outsourcing')
        .reduce((sum, item) => sum + item.amount, 0),
      is_done: true,
      updated_at: new Date().toISOString(),
    }
    const response = transformApiResponse(updatedApiData)

    /* TODO: 実際のAPI実装時にコメントアウトを解除
      const apiResponse = await put<ConstructionFinancialDetailApi>(
        `/construction-financials/${constructionFinancialId}/unpaid`,
        {
          unpaid_items: unpaidForm.value.items.map(item => ({
            supplier: item.supplier,
            amount: item.amount,
            category: item.category,
            expected_payment_month: item.expectedPaymentMonth,
            reason: item.reason,
          })),
          is_done: true // 未払処理完了フラグを立てる
        }
      )
      const response = transformApiResponse(apiResponse)
      */

    constructionFinancialDetail.value = response
    return response
  }

  /**
   * フォームデータをリセット
   */
  const resetForm = () => {
    unpaidForm.value = {
      items: [],
    }
  }

  /**
   * ストア全体をリセット
   */
  const resetStore = () => {
    constructionFinancialDetail.value = null
    resetForm()
  }

  // 計算されたプロパティ
  const hasData = computed(() => constructionFinancialDetail.value !== null)
  const isDone = computed(
    () => constructionFinancialDetail.value?.isDone ?? false
  )
  const canEdit = computed(() => hasData.value && !isDone.value)

  // 利益計算（売上金額 - 材料費累計 - 外注費累計）
  const calculatedProfit = computed(() => {
    if (!constructionFinancialDetail.value) return 0

    const detail = constructionFinancialDetail.value
    return (
      detail.salesAmount -
      detail.materialCumulative -
      detail.outsourcingCumulative
    )
  })

  // 利益率計算
  const calculatedProfitMargin = computed(() => {
    if (
      !constructionFinancialDetail.value ||
      constructionFinancialDetail.value.salesAmount === 0
    )
      return 0

    return Math.round(
      (calculatedProfit.value / constructionFinancialDetail.value.salesAmount) *
        100
    )
  })

  // 未払い項目の合計金額
  const totalUnpaidAmount = computed(() => {
    return unpaidForm.value.items.reduce((sum, item) => sum + item.amount, 0)
  })

  // 材料費の未払い合計
  const materialUnpaidTotal = computed(() => {
    return unpaidForm.value.items
      .filter((item) => item.category === 'material')
      .reduce((sum, item) => sum + item.amount, 0)
  })

  // 外注費の未払い合計
  const outsourcingUnpaidTotal = computed(() => {
    return unpaidForm.value.items
      .filter((item) => item.category === 'outsourcing')
      .reduce((sum, item) => sum + item.amount, 0)
  })

  return {
    // データ
    constructionFinancialDetail,
    unpaidForm,

    // 計算されたプロパティ
    hasData,
    isDone,
    canEdit,
    calculatedProfit,
    calculatedProfitMargin,
    totalUnpaidAmount,
    materialUnpaidTotal,
    outsourcingUnpaidTotal,

    // アクション
    fetchConstructionFinancialDetail,
    updateUnpaid,
    resetForm,
    resetStore,
  }
})
