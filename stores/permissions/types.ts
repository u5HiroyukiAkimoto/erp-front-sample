import type { RolesApiResponse } from '@/stores/roles/types/api'

// 権限ストアの状態を表す型
export type PermissionsState = {
  userPermissions: RolesApiResponse | null
  lastFetchTime: number | null
}

// 権限チェック用の型
export type PermissionKey = keyof Omit<
  RolesApiResponse,
  'id' | 'name' | 'created_at' | 'updated_at'
>

// ページアクセス権限のマッピング
export type PagePermissionMapping = {
  [path: string]: PermissionKey | PermissionKey[]
}

// 権限エラーの型
export type PermissionError = {
  code: 'NO_PERMISSION' | 'FETCH_FAILED' | 'INVALID_TOKEN'
  message: string
  path?: string
}
