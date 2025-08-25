# ジョブ管理システム（ポーリング機能）

在庫 CSV アップロードなどの非同期処理をポーリングでステータス監視し、各ページ上部にアラート形式で状態を表示するためのシステムです。アクティブなジョブ（API フェッチ/ポーリング対象）がない場合は、アラート UI は表示されません。

**🎯 主要機能**

- リアルタイムジョブステータス監視
- **Cookie による永続化**（リロード後も継続）
- 自動スナックバー通知
- レスポンシブな UI アラート表示

## アーキテクチャ

Container/Presentation パターンを採用し、Vue 3 Composition API + Pinia を活用したシンプルで軽量なコンポーネント設計を行っています。

### ディレクトリ構造

```
composables/
├── polling/
│   └── use-inventory-csv-polling.ts       # 在庫CSV用ポーリング機能
├── jobs/
│   ├── use-job-status-utils.ts            # ジョブステータスユーティリティ
│   ├── use-job-cookies.ts                 # Cookie永続化機能
│   └── use-job-restore.ts                 # ジョブ復元機能

stores/
└── jobs/
    ├── index.ts                           # ジョブ管理store（グローバルポーリング機能含む）
    └── types.ts                           # ジョブ関連の型定義

components/
├── containers/
│   └── jobs/
│       ├── manager.vue                    # ジョブ管理Container
│       └── types.ts                       # Container用型定義
└── ui/
    └── jobs/
        ├── alert.vue                      # ジョブアラート表示（Presentation）
        └── types.ts                       # UI用型定義

layouts/
└── default.vue                           # ジョブ復元機能統合

plugins/
└── job-cleanup.client.ts                 # ジョブ管理クリーンアップ
```

## 主な機能

### 1. Cookie 永続化機能 (`composables/jobs/use-job-cookies.ts`)

- アクティブなジョブ情報を Cookie に自動保存
- ページリロード後にジョブ状態を復元
- 7 日間の保存期間設定
- 完了・失敗したジョブは自動的に Cookie から削除

### 2. ジョブ復元機能 (`composables/jobs/use-job-restore.ts`)

- アプリケーション起動時に Cookie からジョブを復元
- 復元されたジョブのポーリングを自動再開
- ジョブタイプに応じた適切なポーリング関数の呼び出し

### 3. グローバルポーリング機能 (`stores/jobs/index.ts`)

- ページ遷移に影響されないポーリング管理
- ジョブ ID ベースでのポーリング制御
- 自動停止条件の設定（COMPLETED/FAILED で停止）
- 適切なクリーンアップ処理
- 既定ポーリング間隔（startGlobalPolling のデフォルト）は 10000ms

### 4. ジョブ管理 Store (`stores/jobs/index.ts`)

- ジョブの追加・更新・削除
- ジョブステータスの管理
- アクティブ/完了ジョブの分類
- ジョブ数の統計情報
- **Watch ベースの状態変化検出**（コールバック方式から変更）

### 5. UI コンポーネント

#### Presentation コンポーネント

- **Alert**: ページ上部のアラート形式でジョブ状態を表示

#### Container コンポーネント

- **Manager**: `watch` を使用したジョブ状態監視と自動削除機能

### 6. レイアウト統合

`layouts/default.vue` で全ページ上部にアラート表示し、ジョブ復元機能を統合。アクティブなジョブがある時のみアラートを表示します。

```vue
<script setup lang="ts">
const { initializeJobs } = useJobRestore()
const jobStore = useJobStore()
const { getJobCount } = storeToRefs(jobStore)

onMounted(() => {
  setTimeout(() => initializeJobs(), 500)
})
</script>

<template>
  <!-- アクティブジョブが1件以上のときのみ表示 -->
  <ContainersJobsManager v-if="getJobCount.active > 0" />
</template>
```

## 使用方法

### 1. 在庫 CSV アップロード

```vue
<script setup>
const { startInventoryJobPolling } = useInventoryCsvPolling()
const jobStore = useJobStore()
const { addJob } = jobStore

const handleUpload = async (file) => {
  const { jobId } = await uploadFile(file)

  // ジョブをstoreに追加（自動的にCookieに保存される）
  // 第3引数は JobType。CSV 取込は 'INVENTORY_CSV'
  addJob(jobId, `在庫CSV取込: ${file.name}`, 'INVENTORY_CSV')

  // ポーリング開始
  startInventoryJobPolling(jobId)
}
</script>
```

### 2. ジョブ復元機能の使用

```vue
<!-- layouts/default.vue -->
<script setup>
// ジョブ復元処理
const { initializeJobs } = useJobRestore()

// マウント時にジョブを復元
onMounted(() => {
  setTimeout(initializeJobs, 500)
})
</script>
```

### 3. ジョブ状態の監視

```vue
<!-- manager.vue -->
<script setup>
const jobStore = useJobStore()
const { getAllJobs } = storeToRefs(jobStore)

// ジョブの状態変化を監視（コールバック不要）
watch(
  () => getAllJobs.value,
  (newJobs, oldJobs) => {
    // 新しく完了したジョブを検出
    newJobs.forEach((job) => {
      if (job.status === 'COMPLETED' || job.status === 'FAILED') {
        const oldJob = oldJobs?.find((old) => old.jobId === job.jobId)
        const wasActive =
          oldJob &&
          (oldJob.status === 'PENDING' || oldJob.status === 'PROCESSING')

        if (wasActive) {
          handleJobCompleted(job.jobId, job.status, job.title)
        }
      }
    })
  },
  { deep: true }
)
</script>
```

### 4. 他の非同期処理への拡張

新しい処理用のポーリング composable を作成:

```typescript
export const useMyFeaturePolling = () => {
  const { getMyFeatureResult } = useMyFeatureApiStore()
  const jobStore = useJobStore()
  const { updateJobStatus, startGlobalPolling, stopGlobalPolling } = jobStore

  const startMyFeatureJobPolling = async (jobId: string) => {
    const pollFunction = async () => {
      try {
        const apiResult = await getMyFeatureResult(jobId)
        const result = {
          ...apiResult,
          errorDetail: apiResult.errorDetail || undefined,
        } as JobResult

        updateJobStatus(result)
      } catch (error) {
        console.error(
          `My Feature ポーリング中にエラー (JobID: ${jobId}):`,
          error
        )
        throw error
      }
    }

    startGlobalPolling(jobId, pollFunction, 10000)
  }

  const stopMyFeatureJobPolling = (jobId: string) => {
    stopGlobalPolling(jobId)
  }

  return {
    startMyFeatureJobPolling,
    stopMyFeatureJobPolling,
  }
}
```

### 5. Cookie 永続化の設定

```typescript
// composables/jobs/use-job-cookies.ts の設定
const COOKIE_OPTIONS = {
  maxAge: 60 * 60 * 24 * 7, // 7日間
  httpOnly: false,
  secure: false,
  sameSite: 'lax' as const,
}
```

## ジョブステータス

- **PENDING**: 待機中（グレー）
- **PROCESSING**: 処理中（ブルー、スピナーアニメーション）
- **COMPLETED**: 完了（グリーン）
- **FAILED**: 失敗（レッド）

## 設定可能オプション

### ポーリング設定

- `interval`: ポーリング間隔
  - グローバル既定値: 10000ms（`startGlobalPolling` のデフォルト引数）
  - 機能ごとに上書き可能（在庫 CSV は 3000ms で指定）

### UI 設定

- `autoRemoveCompleted`: 完了ジョブの自動削除（デフォルト: true）
- `autoRemoveDelay`: 自動削除までの遅延（デフォルト: 5000ms）
- `maxVisible`: アラートで表示する最大ジョブ数（デフォルト: 3 件）

### Cookie 設定

- `maxAge`: Cookie 保存期間（デフォルト: 7 日間）
- `sameSite`: Cookie の SameSite 属性（デフォルト: 'lax'）

## アラート表示仕様

- ページ上部に Vuetify のアラートコンポーネントで表示
- 最大 3 件まで個別表示、それ以上は件数を集約表示
- ステータスに応じた色分け（成功、エラー、情報、警告）
- 各アラートに閉じるボタンを配置
- 処理中はアイコンがスピンアニメーション

## リロード時の動作

1. **Cookie からジョブ復元**: アプリケーション起動時に自動実行
2. **ポーリング再開**: 復元されたアクティブなジョブのポーリングを再開
3. **UI 表示**: 復元されたジョブがアラートに表示される

## 注意点・ベストプラクティス

### ✅ 推奨事項

- **永続化対応**: リロード後もジョブ状態が継続される
- **Watch ベース**: コールバック不要でシンプルな実装
- **Composable 活用**: ロジックの再利用性とテスト容易性
- **適切なクリーンアップ**: メモリリークを防ぐ自動クリーンアップ

### ⚠️ 注意点

- ポーリング処理はグローバルで管理され、ページ遷移しても継続する
- ジョブ完了時またはエラー時に自動的にポーリングが停止される
- 完了ジョブは設定時間後に自動削除（設定により無効化可能）
- エラー発生時はスナックバーで通知
- layout で管理するため、全ページで統一された表示
- Cookie は 7 日間保持され、アクティブなジョブのみ保存される

## 実装上の推奨

### ジョブ状態の監視は watch を使用

```typescript
watch(
  () => getAllJobs.value,
  (newJobs, oldJobs) => {
    // 新しく完了したジョブを検出
  },
  { deep: true }
)
```

### 復元は Composable で統合

```ts
const { initializeJobs } = useJobRestore()
```
