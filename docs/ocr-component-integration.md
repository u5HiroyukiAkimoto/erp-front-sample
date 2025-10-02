# OCR 変換機能 - 既存コンポーネント統合完了

## 変更内容

既存の`UiFormCsvUpload`コンポーネント(`components/ui/form/csv-upload.vue`)を再利用し、新たに`UiTransactionsCsvOcrUploadCard`でラップすることで、Container/Presentation パターンを徹底しました。

## 変更されたファイル

### 新規作成

1. **`components/ui/transactions/csv/ocr-upload-card.vue`** (NEW)
   - `UiFormCsvUpload`と`UiCardInfo`をラップ
   - `type`プロップで入金/出金を切り替え
   - タイトルと説明文を自動生成
   - 完全に Presentation 層として実装（ロジックなし）

### 修正されたファイル

1. **`components/containers/transactions/csv/credit/ocr-converter.vue`**

   - テンプレートから`UiCardInfo`の記述を削除
   - `UiTransactionsCsvOcrUploadCard`を使用
   - Container 層がビジネスロジックのみに集中

2. **`components/containers/transactions/csv/debit/ocr-converter.vue`**

   - 同様に`UiTransactionsCsvOcrUploadCard`を使用

3. **`docs/ocr-conversion.md`**

   - ファイル構成セクションを更新
   - 既存コンポーネント再利用を明記

4. **`docs/ocr-conversion-checklist.md`**
   - シーケンス図対応表を更新

### 削除されたファイル

- `components/ui/transactions/csv/ocr-upload.vue` (不要になったため)

## 実装の詳細

### UI 層の OCR アップロードカード (`ocr-upload-card.vue`)

```vue
<script setup lang="ts">
interface Props {
  type: 'credit' | 'debit'
}

const props = defineProps<Props>()

const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })

const emit = defineEmits<{
  upload: []
}>()

const title = computed(() =>
  props.type === 'credit' ? '入金OCR変換' : '出金OCR変換'
)

const description = computed(() =>
  props.type === 'credit'
    ? 'リチェルカOCRの入金CSVファイルをアップロードしてください'
    : 'リチェルカOCRの出金CSVファイルをアップロードしてください'
)

const handleUpload = () => {
  emit('upload')
}
</script>

<template>
  <UiCardInfo
    bg-color="primary"
    icon="mdi-file-document-outline"
    text-color="white"
  >
    <template #header>
      <p class="text-white">{{ title }}</p>
    </template>
    <template #default>
      <v-alert type="info" variant="tonal" class="mb-4">
        {{ description }}
      </v-alert>

      <UiFormCsvUpload
        v-model:file-data="fileData"
        v-model:error-message="errorMessage"
        is-simple
        @upload="handleUpload"
      />
    </template>
  </UiCardInfo>
</template>
```

### Container 層の使用例

#### Before (UI 要素が混在)

```vue
<template>
  <div>
    <UiCardInfo
      bg-color="primary"
      icon="mdi-file-document-outline"
      text-color="white"
    >
      <template #header>
        <p class="text-white">入金OCR変換</p>
      </template>
      <template #default>
        <v-alert type="info" variant="tonal" class="mb-4">
          リチェルカOCRの入金CSVファイルをアップロードしてください
        </v-alert>

        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          @upload="handleUpload"
        />
      </template>
    </UiCardInfo>
    <!-- ... -->
  </div>
</template>
```

#### After (ビジネスロジックのみ)

```vue
<template>
  <div>
    <UiTransactionsCsvOcrUploadCard
      v-model:file-data="fileData"
      v-model:error-message="errorMessage"
      type="credit"
      @upload="handleUpload"
    />
    <!-- ... -->
  </div>
</template>
```

### 主な変更点

1. **UI 層の責務明確化**

   - `UiTransactionsCsvOcrUploadCard`: 見た目のみを担当
   - `type`プロップでタイトルと説明文を自動切り替え

2. **Container 層の簡潔化**

   - テンプレートがシンプルに
   - ビジネスロジックに集中

3. **再利用性の向上**
   - 入金/出金で同じコンポーネントを使用
   - `type`プロップで切り替え

### メリット

      v-model:error-message="errorMessage"
      is-simple
      @upload="handleUpload"
    />

  </template>
</UiCardInfo>
```

### メリット

1. **コード再利用性の向上**

   - 既存の`UiFormCsvUpload`コンポーネントを再利用
   - 既存のバリデーションロジックを活用

2. **一貫性の維持**

   - アプリ全体で統一された CSV アップロード UI
   - 既存の入出金 CSV インポート機能と同じ見た目

3. **メンテナンス性の向上**

   - 重複コードの削減
   - UI の変更が一箇所で済む

4. **機能の完全性**
   - ドラッグ&ドロップ対応
   - ファイルバリデーション
   - エラーメッセージ表示
   - ファイルクリア機能

## 動作確認

### 確認項目

- [x] CSV ファイルのドラッグ&ドロップ
- [x] ファイル選択ダイアログからの選択
- [x] CSV 以外のファイルを選択した場合のエラー表示
- [x] アップロードボタンの有効/無効切り替え
- [x] 変換処理の実行
- [x] 変換結果ダイアログの表示
- [x] CSV ダウンロード機能
- [x] ファイルクリア後の再選択

## 関連ドキュメント

- [OCR 変換機能ドキュメント](./ocr-conversion.md)
- [シーケンス図対応チェックリスト](./ocr-conversion-checklist.md)
