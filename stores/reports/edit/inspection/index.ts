const initInspectionFormData: InspectionFormData = {
  materialCost: 0,
  materialCumulative: 0,
  outsourcingCost: 0,
  outsourcingCumulative: 0,
}

export const useInspectionStore = defineStore('inspection', () => {
  const { post } = useAuthenticatedFetch()

  // 仕掛処理フォームデータ
  const inspectionForm = ref<InspectionFormData>({ ...initInspectionFormData })

  const _transformApiResponse = (orderId: string, date: string) => {
    return {
      order_id: orderId,
      recording_date: date,
      outsourcing_cost: inspectionForm.value.outsourcingCost,
      outsourcing_cumulative: inspectionForm.value.outsourcingCumulative,
      material_cost: inspectionForm.value.materialCost,
      material_cumulative: inspectionForm.value.materialCumulative,
    }
  }

  /**
   * 仕掛処理の保存
   */
  const updateInspection = async ({
    orderId,
    date,
  }: {
    orderId: string
    date: string
  }) => {
    await post<ApiSuccessResponse<InspectionFormData>>(
      `/v1/finances/wip`,
      _transformApiResponse(orderId, date)
    )
  }

  /**
   * フォームデータをリセット
   */
  const resetForm = () => {
    inspectionForm.value = {
      materialCost: 0,
      materialCumulative: 0,
      outsourcingCost: 0,
      outsourcingCumulative: 0,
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
