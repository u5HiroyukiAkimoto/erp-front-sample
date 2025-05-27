export const MENU_ITEMS = [
  {
    title: 'トップページ',
    icon: 'mdi-home',
    to: '/',
    subLinks: undefined,
  },
  {
    title: '入出金管理',
    icon: 'mdi-currency-jpy',
    to: '',
    subLinks: [
      {
        title: '入出金一覧・検索',
        to: '',
      },
      {
        title: '入出金報告書',
        to: '',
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
    title: '工事台帳管理',
    icon: 'mdi-notebook',
    to: '/transactions',
    subLinks: undefined,
  },
  {
    title: '電報法ストレージ',
    icon: 'mdi-layers-triple',
    to: '',
    subLinks: undefined,
  },
  {
    title: '在庫データ取り込み',
    icon: 'mdi-database-import',
    to: '',
    subLinks: undefined,
  },
  {
    title: '管理者管理',
    icon: 'mdi-account-circle',
    to: '',
    subLinks: undefined,
  },
  {
    title: 'マスター管理',
    icon: 'mdi-database-cog',
    to: '',
    subLinks: undefined,
  },
] as const
