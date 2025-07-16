export const ROLES_OPTIONS = [
  {
    label: '入出金管理',
    value: 'creditDebitAccess',
    icon: 'mdi-currency-jpy',
  },
  {
    label: 'オーダー登録・編集',
    value: 'editOrderAccess',
    icon: 'mdi-order-bool-descending-variant',
  },
  {
    label: 'オーダー原価移し替え',
    value: 'transferOrderAccess',
    icon: 'mdi-swap-horizontal',
  },
  { label: '報告書管理', value: 'reportAccess', icon: 'mdi-note-text' },
  {
    label: '工事台帳管理',
    value: 'constructionAccess',
    icon: 'mdi-notebook',
  },
  {
    label: '電帳法ストレージ',
    value: 'storageAccess',
    icon: 'mdi-layers-triple',
  },
  {
    label: '在庫関連',
    value: 'inventoryAccess',
    icon: 'mdi-database-import',
  },
  {
    label: '予算書',
    value: 'budgetAccess',
    icon: 'mdi-calculator',
  },
  {
    label: 'システム管理者',
    value: 'systemAdminAccess',
    icon: 'mdi-account-circle',
  },
  {
    label: '管理本部系マスター',
    value: 'corporateMasterAccess',
    icon: 'mdi-database-cog',
  },
  {
    label: '部門系マスター',
    value: 'departmentMasterAccess',
    icon: 'mdi-domain',
  },
] as const
