# OCR 変換機能

リチェルカ OCR で出力された CSV ファイルを、この Nuxt アプリ専用のフォーマットに変換する機能です。

## 概要

この機能は以下のシーケンスで動作します:

### シーケンスフロー

```
1. 利用者 → リチェルカOCR: 書類アップロード/実行
2. リチェルカOCR → CSVファイル: CSV出力 (ocr_result.csv)
   ※ Shift-JIS or UTF-8形式
3. 利用者 → フロントエンド: CSVをインポート (ドラッグ&ドロップ等)
4. フロントエンド → CSVファイル: CSV読み込み
5. フロントエンド: CSVパース & JSON整形 (配列・ネスト生成)
6. フロントエンド → Backend API: POST /credits/csv/convert または /debits/csv/convert
   ※ JSONペイロード送信
7. Backend API: 検証・重複チェック・権限確認
8. Backend API → フロントエンド: 200 OK { JSONレスポンス }
   ※ 成功データ/警告/エラー明細を含む
9. フロントエンド: JSON→CSVに変換 (レポート/エラーCSV)
10. フロントエンド → 利用者: CSVダウンロード

【異常系】
- バリデーションNG or APIエラー時
  Backend API → フロントエンド: 4xx/5xx { エラーJSON }
  フロントエンド → 利用者: リトライ案内/エラーメッセージ表示
```

## 対応データ

### 入金データ

- リチェルカ OCR 入金 CSV ファイル → アプリ専用入金データ
- エンドポイント: `POST /credits/csv/convert`

### 出金データ

- リチェルカ OCR 出金 CSV ファイル → アプリ専用出金データ
- エンドポイント: `POST /debits/csv/convert`

## ファイル構成

### 型定義

- `types/ocr.ts` - OCR データの型定義

### Composables

- `composables/transactions/use-ocr-credit-converter.ts` - 入金 OCR 変換ロジック
- `composables/transactions/use-ocr-debit-converter.ts` - 出金 OCR 変換ロジック
- `composables/transactions/use-ocr-conversion-api.ts` - API 呼び出しロジック

### UI Components (Presentation 層)

- `components/ui/form/csv-upload.vue` - CSV アップロード UI (既存コンポーネント)
- `components/ui/transactions/csv/ocr-upload-card.vue` - OCR アップロードカード (ラッパー)
- `components/ui/transactions/csv/ocr-result-dialog.vue` - 変換結果ダイアログ

### Container Components (Container 層)

- `components/containers/transactions/csv/credit/ocr-converter.vue` - 入金 OCR 変換コンテナ
- `components/containers/transactions/csv/debit/ocr-converter.vue` - 出金 OCR 変換コンテナ

### Pages

- `pages/transactions/csv/index.vue` - OCR 変換機能が組み込まれたページ

## 使用方法

### 1. ページアクセス

`/transactions/csv` にアクセスします。

### 2. タブ選択

- 入金データを変換する場合: **入金**タブを選択
- 出金データを変換する場合: **出金**タブを選択

### 3. CSV ファイルアップロード

OCR 変換カード内で以下のいずれかの方法で CSV ファイルをアップロード:

- ドラッグ&ドロップ
- クリックしてファイル選択

### 4. 変換実行

「変換実行」ボタンをクリックして変換処理を開始します。

### 5. 結果確認とダウンロード

変換完了後、結果ダイアログが表示されます:

- 成功件数・エラー件数の確認
- CSV ファイルのダウンロード

## データマッピング

### 入金データ (OCR → アプリ形式)

| OCR カラム名        | API フィールド名        | 型          |
| ------------------- | ----------------------- | ----------- |
| 注文書番号          | order_number            | string      |
| オーダー ID/物件 ID | order_id                | string      |
| 枝番号              | branch_number           | string/null |
| 取引先コード        | supplier_code           | string      |
| 請求の種別          | invoice_type            | string      |
| 税率                | tax_rate                | string      |
| 請求金額(税込)      | invoice_amount_with_tax | number/null |
| 請求金額(税別)      | invoice_amount_pre_tax  | number/null |
| 科目名              | account_name            | string/null |
| 入金方法            | payment_method          | string      |
| ...                 | ...                     | ...         |

### 出金データ (OCR → アプリ形式)

| OCR カラム名                    | API フィールド名        | 型            |
| ------------------------------- | ----------------------- | ------------- |
| 注文書番号                      | order_number            | string        |
| オーダー ID/物件 ID             | order_id                | string        |
| 取引先コード.支払先名(取引先名) | supplier_code           | string (抽出) |
| 科目名                          | account_name            | string        |
| 税率                            | tax_rate                | string        |
| 支払金額(税込)                  | invoice_amount_with_tax | number/null   |
| 支払金額(税別)                  | invoice_amount_pre_tax  | number/null   |
| ...                             | ...                     | ...           |

## エラーハンドリング

### クライアントサイド

- CSV ファイルが空の場合
- ファイル読み込みエラー
- ネットワークエラー

### サーバーサイド

API レスポンスに含まれるエラー情報:

```typescript
// 成功レスポンス (200 OK)
{
  success: true,
  message: "変換が完了しました",
  converted_count: 10,
  error_count: 0,
  data: [...] // 変換済みデータ配列
}

// 一部エラーあり (200 OK)
{
  success: true,
  message: "変換が完了しましたが、一部エラーがあります",
  converted_count: 8,
  error_count: 2,
  data: [...], // 成功した変換データのみ
  errors: [
    {
      row: 1,
      field: "order_number",
      message: "注文書番号が不正です"
    },
    {
      row: 5,
      field: "invoice_amount_with_tax",
      message: "金額の形式が不正です"
    }
  ]
}

// バリデーションエラー (4xx)
{
  success: false,
  message: "リクエストに問題があります",
  converted_count: 0,
  error_count: 10,
  errors: [...]
}

// サーバーエラー (5xx)
{
  success: false,
  message: "サーバーで内部エラーが発生しました",
  converted_count: 0,
  error_count: 0
}
```

### エラーハンドリングフロー

1. **CSV パースエラー**

   - エラーメッセージをスナックバーで表示
   - 処理を中断

2. **API エラー (4xx/5xx)**

   - `handleApiError()` でエラーを解析
   - HTTP ステータスに応じたメッセージを表示
   - リトライ案内を表示

3. **一部変換エラー**
   - 成功件数とエラー件数を表示
   - エラー詳細を結果ダイアログで確認可能
   - 成功したデータのみ CSV ダウンロード可能

## 注意事項

1. **文字コード**: CSV ファイルは UTF-8 形式を推奨
2. **ファイルサイズ**: 大量データの場合、処理に時間がかかる可能性があります
3. **データ検証**: API 側で入力値の検証が行われます
4. **日付形式**: YYYYMMDD 形式 (例: 20250831)
5. **取引先コード**: 出金データの場合、"565,株式会社高昌"のような形式から"565"を抽出

## 開発情報

### シーケンス図との対応

| シーケンス図のステップ    | 実装箇所                                     | 説明                                                |
| ------------------------- | -------------------------------------------- | --------------------------------------------------- |
| 1. OCR 書類アップロード   | 外部システム                                 | リチェルカ OCR での処理                             |
| 2. CSV 出力               | 外部システム                                 | リチェルカ OCR からの出力                           |
| 3. CSV インポート         | `UiTransactionsCsvOcrUpload.vue`             | ドラッグ&ドロップ UI                                |
| 4. CSV 読み込み           | `useOcrCreditConverter.parseCsvFile()`       | FileReader API 使用                                 |
| 5. CSV パース & JSON 整形 | `useOcrCreditConverter.convertToApiFormat()` | OCR 形式 →API 形式変換                              |
| 6. POST API               | `useOcrConversionApi.convertCreditOcr()`     | `/credits/csv/convert` または `/debits/csv/convert` |
| 7. 検証・処理             | バックエンド API                             | サーバー側での検証・変換処理                        |
| 8. JSON レスポンス返却    | `OcrConversionResponse`                      | 成功データ/エラー明細を含む                         |
| 9. JSON→CSV 変換          | `useOcrCreditConverter.exportToCsv()`        | レスポンスデータを CSV 化                           |
| 10. CSV ダウンロード      | `handleDownload()`                           | Blob 生成 & ダウンロード                            |
| エラー時                  | `handleApiError()`                           | 4xx/5xx エラーのハンドリング                        |

### Container/Presentation パターン

このアプリケーションは、Container/Presentation パターンを採用しています:

- **Presentation 層** (`components/ui/*`): 見た目のみを担当、ロジックを持たない
- **Container 層** (`components/containers/*`): ビジネスロジック、状態管理、API 呼び出しを担当
- **Store**: Container 層または Pages 層から呼び出し

### 拡張方法

新しい OCR フォーマットに対応する場合:

1. `types/ocr.ts` に新しい型を追加
2. `composables/transactions/` に新しいコンバーターを作成
3. UI コンポーネントは再利用可能
4. 新しい Container コンポーネントを作成

## テスト

(TODO: テストコードの追加)

```bash
# 単体テスト
npm run test

# E2Eテスト
npm run test:e2e
```

## 関連ドキュメント

- [入出金管理機能](./transactions.md)
- [CSV インポート機能](./csv-import.md)
- [API 仕様書](./api-spec.md)
