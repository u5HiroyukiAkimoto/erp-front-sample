export const MENU_ITEMS = [
  {
    title: 'トップページ',
    icon: 'mdi-home',
    to: '/',
  },
  {
    title: '入出金管理',
    icon: 'mdi-currency-jpy',
    to: '/transactions',
    subLinks: [
      {
        title: '入出金一覧・検索',
        to: '/transactions',
      },
      {
        title: '入出金報告書',
        to: '',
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
      },
      {
        title: '原価移動',
        to: '/orders/merge',
      },
    ],
  },
  {
    title: '報告書管理',
    icon: 'mdi-note-text',
    to: '',
    subLinks: [
      {
        title: '報告書出力',
        to: '',
      },
      {
        title: '完成未成報告書',
        to: '',
      },
      {
        title: '当月原価予測',
        to: '',
      },
    ],
  },
  {
    title: 'ユーザー管理',
    icon: 'mdi-clipboard-account',
    to: '/employees',
  },
  {
    title: '工事台帳管理',
    icon: 'mdi-notebook',
    to: '',
  },
  {
    title: '電報法ストレージ',
    icon: 'mdi-layers-triple',
    to: '',
  },
  {
    title: '在庫データ取り込み',
    icon: 'mdi-database-import',
    to: '',
  },
  {
    title: '管理者管理',
    icon: 'mdi-account-circle',
    to: '/administrators',
    subLinks: [
      {
        title: '管理者情報',
        to: '/administrators',
      },
      {
        title: '権限グループ',
        to: '/administrators/roles',
      },
    ],
  },
  {
    title: 'マスター管理',
    icon: 'mdi-database-cog',
    to: '/masters',
    subLinks: [
      {
        title: 'マスター一覧',
        to: '/masters',
      },

      {
        title: '部門マスター',
        to: '/masters/departments',
      },
      {
        title: 'サイトマスター',
        to: '/masters/sites',
      },
      {
        title: '取引先マスター',
        to: '/masters/suppliers',
      },
      {
        title: '権限グループマスター',
        to: '/masters/roles',
      },
      {
        title: 'ユーザー（社員）マスター',
        to: '/masters/employees',
      },
      {
        title: '技術者マスター',
        to: '/masters/engineers',
      },
      {
        title: '建設業種マスター',
        to: '/masters/industries',
      },
      {
        title: 'プロジェクトマスター',
        to: '/masters/projects',
      },
    ],
  },
] as const
