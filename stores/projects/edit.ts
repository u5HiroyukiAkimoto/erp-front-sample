import type { ProjectData } from '@/stores/projects/types'
import type {
  ProjectApiResponse,
  CreateProjectRequest,
  UpdateProjectRequest,
} from '@/stores/projects/types/api'

// プロジェクトフォームの初期データ
export const initialProjectFormData: ProjectData = {
  id: 0,
  code: '',
  name: '',
  department: {
    id: null,
    code: null,
    name: '',
  },
  targetGrossProfitRate: 0,
  targetOrdinaryProfitRate: 0,
  isSbRelated: false,
  createdAt: '',
  updatedAt: '',
}

export const useProjectEditStore = defineStore('projectEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const project = ref<ProjectData>({ ...initialProjectFormData })

  // プロジェクト詳細取得（編集用）
  const getProjectById = async (id: number) => {
    const response = await get<ProjectApiResponse>(`/v1/projects/${id}`)

    project.value = {
      id: Number(response.id),
      code: response.code,
      name: response.name,
      department: {
        id: response.department.id,
        code: response.department.code,
        name: response.department.name,
      },
      targetGrossProfitRate: Number(response.target_gross_profit_rate),
      targetOrdinaryProfitRate: Number(response.target_ordinary_profit_rate),
      isSbRelated: response.is_sb_related,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // プロジェクト作成
  const createProject = async () => {
    const projectData: CreateProjectRequest = {
      code: project.value.code,
      name: project.value.name,
      department_id: Number(project.value.department.id),
      target_gross_profit_rate: project.value.targetGrossProfitRate,
      target_ordinary_profit_rate: project.value.targetOrdinaryProfitRate,
      is_sb_related: project.value.isSbRelated,
    }
    await post('/v1/projects', projectData)
  }

  // プロジェクト更新
  const updateProject = async (id: number) => {
    const projectData: UpdateProjectRequest = {
      code: project.value.code,
      name: project.value.name,
      department_id: Number(project.value.department.id),
      target_gross_profit_rate: project.value.targetGrossProfitRate,
      target_ordinary_profit_rate: project.value.targetOrdinaryProfitRate,
      is_sb_related: project.value.isSbRelated,
    }
    await put(`/v1/projects/${id}`, projectData)
  }

  // フォームデータをリセット
  const resetProject = () => {
    project.value = { ...initialProjectFormData }
  }

  // プロジェクト削除
  const deleteProject = async (id: number) => {
    await del(`/v1/projects/${id}`)
  }

  return {
    // State
    project,

    // Actions
    getProjectById,
    createProject,
    updateProject,
    resetProject,
    deleteProject,
  }
})
