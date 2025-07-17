import type { PermissionKeys } from '@/stores/permissions/types/api'

export interface NavigationItem {
  title: string
  icon: string
  to: string
  permission?: PermissionKeys
  subLinks?: SubLink[]
}

export interface SubLink {
  title: string
  to: string
  permission?: PermissionKeys
}

export const MENU_ITEMS: NavigationItem[] = [
  {
    title: 'トップページ',
    icon: 'mdi-home',
    to: '/',
  },
  {
    title: '入出金管理',
    icon: 'mdi-currency-jpy',
    to: '/transactions',
    permission: 'creditDebitAccess',
    subLinks: [
      {
        title: '入出金一覧・検索',
        to: '/transactions',
        permission: 'creditDebitAccess',
      },
      {
        title: '入出金報告書',
        to: '',
        permission: 'creditDebitAccess',
      },
    ],
  },
  {
    title: 'オーダー管理',
    icon: 'mdi-order-bool-descending-variant',
    to: '/orders',
    subLinks: [
      {
        title: 'オーダー一覧・検索',
        to: '/orders',
        permission: 'editOrderAccess',
      },
      {
        title: '原価移動',
        to: '/orders/merge',
        permission: 'transferOrderAccess',
      },
    ],
  },
  {
    title: '報告書管理',
    icon: 'mdi-note-text',
    to: '',
    permission: 'reportAccess',
    subLinks: [
      {
        title: '報告書出力',
        to: '',
        permission: 'reportAccess',
      },
      {
        title: '完成未成報告書',
        to: '',
        permission: 'reportAccess',
      },
      {
        title: '当月原価予測',
        to: '',
        permission: 'reportAccess',
      },
    ],
  },
  {
    title: 'ユーザー管理',
    icon: 'mdi-clipboard-account',
    to: '/employees',
    permission: 'corporateMasterAccess',
  },
  {
    title: '工事台帳管理',
    icon: 'mdi-notebook',
    to: '',
    permission: 'constructionAccess',
  },
  {
    title: '電報法ストレージ',
    icon: 'mdi-layers-triple',
    to: '',
    permission: 'storageAccess',
  },
  {
    title: '在庫データ取り込み',
    icon: 'mdi-database-import',
    to: '',
    permission: 'inventoryAccess',
  },
  {
    title: '管理者管理',
    icon: 'mdi-account-circle',
    to: '/administrators',
    permission: 'systemAdminAccess',
    subLinks: [
      {
        title: '管理者情報',
        to: '/administrators',
        permission: 'systemAdminAccess',
      },
      {
        title: '権限グループ',
        to: '/administrators/roles',
        permission: 'systemAdminAccess',
      },
    ],
  },
  {
    title: 'マスター管理',
    icon: 'mdi-database-cog',
    to: '/masters/admin',
    subLinks: [
      {
        title: '管理本部系',
        to: '/masters/admin',
        permission: 'corporateMasterAccess',
      },

      {
        title: '部門系',
        to: '/masters',
        permission: 'departmentMasterAccess',
      },
    ],
  },
] as const
