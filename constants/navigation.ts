export const MENU_ITEMS = [
  {
    title: 'トップページ',
    icon: 'mdi-home',
    to: '/',
  },
  {
    title: '入出金管理',
    icon: 'mdi-currency-jpy',
    subLinks: [
      {
        title: '入出金一覧・検索',
        to: '/',
      },
      {
        title: '入出金報告書',
        to: '/hogehoge',
      },
    ],
  },
  {
    title: '報告書管理',
    icon: 'mdi-note-text',
    subLinks: [
      {
        title: '報告書出力',
        to: '/hogehoge',
      },
      {
        title: '完成未成報告書',
        to: '/hogehoge',
      },
      {
        title: '当月原価予測',
        to: '/hogehoge',
      },
    ],
  },
  {
    title: '工事台帳管理',
    icon: 'mdi-notebook',
    to: '/transactions',
  },
  {
    title: '電報法ストレージ',
    icon: 'mdi-layers-triple',
    to: '/hogehoge',
  },
  {
    title: '在庫データ取り込み',
    icon: 'mdi-database-import',
    to: '/hogehoge',
  },
  {
    title: '管理者管理',
    icon: 'mdi-account-circle',
    to: '/hogehoge',
  },
  {
    title: 'マスター管理',
    icon: 'mdi-database-cog',
    to: '/hogehoge',
  },
] as const
