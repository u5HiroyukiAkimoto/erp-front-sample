# ジョブ管理システム（ポーリング機能）

在庫 CSV アップロードなどの非同期処理をポーリングでステータス監視し、各ページ上部にアラート形式で状態を表示するためのシステムです。

## アーキテクチャ

Container/Presentation パターンを採用し、シンプルで軽量なコンポーネント設計を行っています。

### ディレクトリ構造

```
composables/
├── polling/
│   ├── use-polling.ts                     # 汎用ポーリング機能
│   └── use-inventory-csv-polling.ts       # 在庫CSV用ポーリング機能
└── jobs/
    └── use-job-status-utils.ts            # ジョブステータスユーティリティ

stores/
└── jobs/
    └── index.ts                           # ジョブ管理store

components/
├── containers/
│   └── jobs/
│       └── manager.vue                    # ジョブ管理Container
└── ui/
    └── jobs/
        └── alert.vue                      # ジョブアラート表示（Presentation）

types/
└── jobs.ts                               # ジョブ関連の型定義
```

## 主な機能

### 1. 汎用ポーリング機能 (`use-polling.ts`)

- 指定した関数を定期実行
- 停止条件の設定
- 最大試行回数の制限
- 自動タイマークリーンアップ

### 2. ジョブ管理 Store (`stores/jobs/index.ts`)

- ジョブの追加・更新・削除
- ジョブステータスの管理
- アクティブ/完了ジョブの分類
- ジョブ数の統計情報

### 3. UI コンポーネント

#### Presentation コンポーネント

- **Alert**: ページ上部のアラート形式でジョブ状態を表示

#### Container コンポーネント

- **Manager**: ジョブ管理ロジックと自動削除機能

### 4. レイアウト統合

`layouts/default.vue` で全ページ上部にアラート表示し、ジョブステータスを確認可能。

## 使用方法

### 1. 在庫 CSV アップロード

```vue
<script setup>
const { startInventoryJobPolling } = useInventoryCsvPolling()
const jobStore = useJobStore()

const handleUpload = async (file) => {
  const { jobId } = await uploadFile(file)

  // ジョブをstoreに追加
  jobStore.addJob(jobId, `在庫CSV取込: ${file.name}`, 'PENDING')

  // ポーリング開始
  startInventoryJobPolling(jobId)
}
</script>
```

### 2. 他の非同期処理への拡張

新しい処理用のポーリング composable を作成:

```typescript
export const useMyFeaturePolling = () => {
  const { startPolling } = usePolling()

  const startMyFeatureJob = async (jobId: string) => {
    const shouldStop = (result) => {
      return result.status === 'COMPLETED' || result.status === 'FAILED'
    }

    return await startPolling(
      () => getMyFeatureJobResult(jobId),
      shouldStop,
      3000
    )
  }

  return { startMyFeatureJob }
}
```

## ジョブステータス

- **PENDING**: 待機中（グレー）
- **PROCESSING**: 処理中（ブルー、スピナーアニメーション）
- **COMPLETED**: 完了（グリーン）
- **FAILED**: 失敗（レッド）

## 設定可能オプション

- `interval`: ポーリング間隔（デフォルト: 3000ms）
- `maxAttempts`: 最大試行回数（デフォルト: 100 回）
- `autoRemoveCompleted`: 完了ジョブの自動削除（デフォルト: true）
- `autoRemoveDelay`: 自動削除までの遅延（デフォルト: 5000ms）
- `maxVisible`: アラートで表示する最大ジョブ数（デフォルト: 3 件）

## アラート表示仕様

- ページ上部に Vuetify のアラートコンポーネントで表示
- 最大 3 件まで個別表示、それ以上は件数を集約表示
- ステータスに応じた色分け（成功、エラー、情報、警告）
- 各アラートに閉じるボタンを配置
- 処理中はアイコンがスピンアニメーション

## 注意点

- ポーリング処理はコンポーネントのアンマウント時に自動停止
- 完了ジョブは設定時間後に自動削除（設定により無効化可能）
- エラー発生時はスナックバーで通知
- layout で管理するため、全ページで統一された表示
