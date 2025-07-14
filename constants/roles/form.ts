export const ROLES_OPTIONS = [
  {
    label: '入出金管理',
    value: 'creditDebitAccess',
    icon: 'mdi-currency-jpy',
  },
  {
    label: 'オーダー管理',
    value: 'orderAccess',
    icon: 'mdi-order-bool-descending-variant',
  },
  { label: '報告書管理', value: 'reportAccess', icon: 'mdi-note-text' },
  {
    label: '工事台帳管理',
    value: 'construction',
    icon: 'mdi-notebook',
  },
  {
    label: '電帳法ストレージ',
    value: 'storage',
    icon: 'mdi-layers-triple',
  },
  {
    label: '在庫データ取り込み',
    value: 'inventoryImport',
    icon: 'mdi-database-import',
  },
  {
    label: '管理者管理',
    value: 'systemAdmin',
    icon: 'mdi-account-circle',
  },
  {
    label: 'マスター管理',
    value: 'corporateMaster',
    icon: 'mdi-database-cog',
  },
] as const
