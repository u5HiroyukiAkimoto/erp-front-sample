/* eslint-disable @typescript-eslint/no-unused-vars */
const initInspectionFormData: InspectionFormData = {
  materialCost: 0,
  outsourcingCost: 0,
}

export const useInspectionStore = defineStore('inspection', () => {
  // TODO: 実際のAPI実装時にコメントアウトを解除
  // const { get, put } = useAuthenticatedFetch()

  // 仕掛処理フォームデータ
  const inspectionForm = ref<InspectionFormData>({ ...initInspectionFormData })

  // eslint-disable-next-line no-unused-vars
  const _transformApiResponse = () => {
    return {
      material_cost: inspectionForm.value.materialCost,
      outsourcing_cost: inspectionForm.value.outsourcingCost,
    }
  }

  /**
   * 仕掛処理の保存
   */
  const updateInspection = async ({
    // eslint-disable-next-line no-unused-vars
    orderId,
    // eslint-disable-next-line no-unused-vars
    date,
  }: {
    orderId: string
    date: string
  }) => {
    // TODO: 実際のAPI実装時にコメントアウトを解除
    // 暫定対応：ダミーレスポンス
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬
    // const response = await put<ApiSuccessResponse<InspectionFormData>>(
    //   `/v1/construction-financials/${constructionFinancialId}/inspection`,
    //   _transformApiResponse()
    // )
    // return response.data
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
    resetForm()
  }

  return {
    // データ
    inspectionForm,

    // アクション
    updateInspection,
    resetForm,
    resetStore,
  }
})
