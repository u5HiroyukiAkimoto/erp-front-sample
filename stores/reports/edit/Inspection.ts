import type { ConstructionFinancialDetailApi } from '@/stores/reports/edit/types/api'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

export const useInspectionStore = defineStore('inspection', () => {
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
    remarks: '仕掛処理前のダミーデータ',
    created_at: '2025-06-27T12:41:25',
    updated_at: '2025-06-27T12:41:25',
  }

  // 完成未成工事の詳細データ
  const constructionFinancialDetail = ref<ConstructionFinancialData | null>(
    null
  )

  // 仕掛処理フォームデータ
  const inspectionForm = ref<InspectionFormData>({
    materialCost: 0,
    outsourcingCost: 0,
  })

  // ローディング状態
  const loading = ref(false)

  // エラー状態
  const error = ref<string | null>(null)

  /**
   * 指定された完成未成工事の詳細を取得
   */
  const fetchConstructionFinancialDetail = async (
    constructionFinancialId: string
  ) => {
    loading.value = true
    error.value = null

    try {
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

      // フォームに現在の値をセット
      if (response) {
        inspectionForm.value = {
          materialCost: response.materialCost,
          outsourcingCost: response.outsourcingCost,
        }
      }

      return response
    } catch (err) {
      console.error('完成未成工事の詳細取得に失敗:', err)
      error.value = '完成未成工事の詳細取得に失敗しました'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * 仕掛処理の保存
   */
  const updateInspection = async (constructionFinancialId: string) => {
    loading.value = true
    error.value = null

    try {
      // TODO: 実際のAPI実装時にコメントアウトを解除
      console.log('仕掛処理API呼び出し（暫定対応）:', {
        constructionFinancialId,
        data: inspectionForm.value,
      })

      // 暫定対応：ダミーレスポンス
      await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬
      const updatedApiData: ConstructionFinancialDetailApi = {
        ...dummyApiData,
        material_cost: inspectionForm.value.materialCost,
        outsourcing_cost: inspectionForm.value.outsourcingCost,
        is_done: true,
        updated_at: new Date().toISOString(),
      }
      const response = transformApiResponse(updatedApiData)

      /* TODO: 実際のAPI実装時にコメントアウトを解除
      const apiResponse = await put<ConstructionFinancialDetailApi>(
        `/construction-financials/${constructionFinancialId}`,
        {
          material_cost: inspectionForm.value.materialCost,
          outsourcing_cost: inspectionForm.value.outsourcingCost,
          remarks: inspectionForm.value.remarks,
          is_done: true // 仕掛処理完了フラグを立てる
        }
      )
      const response = transformApiResponse(apiResponse)
      */

      constructionFinancialDetail.value = response
      return response
    } catch (err) {
      console.error('仕掛処理の保存に失敗:', err)
      error.value = '仕掛処理の保存に失敗しました'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * フォームデータをリセット
   */
  const resetForm = () => {
    inspectionForm.value = {
      materialCost: 0,
      outsourcingCost: 0,
    }
  }

  /**
   * ストア全体をリセット
   */
  const resetStore = () => {
    constructionFinancialDetail.value = null
    resetForm()
    error.value = null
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

  return {
    // データ
    constructionFinancialDetail,
    inspectionForm,
    loading,
    error,

    // 計算されたプロパティ
    hasData,
    isDone,
    canEdit,
    calculatedProfit,
    calculatedProfitMargin,

    // アクション
    fetchConstructionFinancialDetail,
    updateInspection,
    resetForm,
    resetStore,
  }
})
