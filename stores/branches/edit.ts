import type { BranchesData } from '@/stores/branches/types'
import type {
  BranchesApiResponse,
  CreateBranchesRequest,
  UpdateBranchesRequest,
} from '@/stores/branches/types/api'

// 拠点フォームの初期データ
export const initialBranchFormData: BranchesData = {
  id: 0,
  code: '',
  name: '',
  createdAt: '',
  updatedAt: '',
}

export const useBranchEditStore = defineStore('branchEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const branch = ref<BranchesData>({ ...initialBranchFormData })

  // 拠点詳細取得（編集用）
  const getBranchById = async (id: number) => {
    const response = await get<BranchesApiResponse>(`/v1/branches/${id}`)

    branch.value = {
      id: Number(response.id),
      code: response.code,
      name: response.name,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 拠点作成
  const createBranch = async () => {
    const branchData: CreateBranchesRequest = {
      code: branch.value.code,
      name: branch.value.name,
    }
    await post('/v1/branches', branchData)
  }

  // 拠点更新
  const updateBranch = async (id: number) => {
    const branchData: UpdateBranchesRequest = {
      code: branch.value.code,
      name: branch.value.name,
    }
    await put(`/v1/branches/${id}`, branchData)
  }

  // フォームデータをリセット
  const resetBranch = () => {
    branch.value = { ...initialBranchFormData }
  }

  // 拠点削除
  const deleteBranch = async (id: number) => {
    await del(`/v1/branches/${id}`)
  }

  return {
    // State
    branch,

    // Actions
    getBranchById,
    createBranch,
    updateBranch,
    resetBranch,
    deleteBranch,
  }
})
