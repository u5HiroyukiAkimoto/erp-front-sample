export const ROLES_OPTIONS = [
  {
    label: '入出金管理',
    value: 'cash',
    icon: 'mdi-currency-jpy',
    active: true,
  },
  {
    label: 'オーダー管理',
    value: 'order',
    icon: 'mdi-order-bool-descending-variant',
    active: true,
  },
  { label: '報告書管理', value: 'report', icon: 'mdi-note-text', active: true },
  {
    label: '工事台帳管理',
    value: 'progress',
    icon: 'mdi-notebook',
    active: true,
  },
  {
    label: '電帳法ストレージ',
    value: 'storage',
    icon: 'mdi-layers-triple',
    active: true,
  },
  {
    label: '在庫データ取り込み',
    value: 'stockImport',
    icon: 'mdi-database-import',
    active: true,
  },
  {
    label: '管理者管理',
    value: 'adminManage',
    icon: 'mdi-account-circle',
    active: true,
  },
  {
    label: 'マスター管理',
    value: 'masterManage',
    icon: 'mdi-database-cog',
    active: true,
  },
] as const
