# OCR 変換機能 - シーケンス図対応チェックリスト

## ✅ 実装完了項目

### 1. CSV 読み込みフェーズ

- [x] **ステップ 1-2**: OCR → CSV ファイル出力 (外部システム)
- [x] **ステップ 3**: 利用者 → フロントエンド: CSV インポート
  - 実装: `UiTransactionsCsvOcrUpload.vue` (ドラッグ&ドロップ対応)
- [x] **ステップ 4**: フロントエンド → CSV ファイル読み込み
  - 実装: `useOcrCreditConverter.parseCsvFile()` / `useOcrDebitConverter.parseCsvFile()`
  - FileReader API を使用して UTF-8/Shift-JIS 対応

### 2. 変換フェーズ

- [x] **ステップ 5**: フロントエンド内で CSV パース & JSON 整形
  - 実装: `useOcrCreditConverter.convertToApiFormat()` / `useOcrDebitConverter.convertToApiFormat()`
  - OCR 形式 → API 送信用 JSON 形式に変換
  - 配列・ネスト構造生成

### 3. API 通信フェーズ

- [x] **ステップ 6**: フロントエンド → Backend API: POST

  - エンドポイント:
    - 入金: `POST /credits/csv/convert`
    - 出金: `POST /debits/csv/convert`
  - 実装: `useOcrConversionApi.convertCreditOcr()` / `convertDebitOcr()`
  - JSON ペイロード送信

- [x] **ステップ 7**: Backend API で検証・重複チェック・権限確認

  - サーバー側実装 (バックエンド担当)

- [x] **ステップ 8**: Backend API → フロントエンド: 200 OK
  - レスポンス型: `OcrConversionResponse`
  - 含まれる情報:
    - `success`: boolean
    - `message`: string
    - `converted_count`: 成功件数
    - `error_count`: エラー件数
    - `data`: 変換済みデータ配列
    - `errors`: エラー明細 (オプショナル)

### 4. 結果出力フェーズ

- [x] **ステップ 9**: フロントエンド内で JSON→CSV 変換

  - 実装: `useOcrCreditConverter.exportToCsv()` / `useOcrDebitConverter.exportToCsv()`
  - レスポンスデータを CSV 形式に変換

- [x] **ステップ 10**: フロントエンド → 利用者: CSV ダウンロード
  - 実装: Container 層の `handleDownload()`
  - Blob 生成 & ダウンロードリンク作成
  - タイムスタンプ付きファイル名

### 5. エラーハンドリング

- [x] **異常系**: バリデーション NG or API エラー
  - 4xx/5xx エラー時の処理
  - 実装: `handleApiError()` (composables/use-api-error-handling.ts)
  - HTTP ステータスに応じた適切なメッセージ表示
  - リトライ案内/エラーメッセージ表示

## 📋 実装の詳細

### フロー対応表

| #     | シーケンス図   | 実装ファイル                                                 | 関数/コンポーネント                        |
| ----- | -------------- | ------------------------------------------------------------ | ------------------------------------------ |
| 1-2   | OCR 書類処理   | 外部システム                                                 | リチェルカ OCR                             |
| 3     | CSV インポート | `components/ui/transactions/csv/ocr-upload.vue`              | `UiTransactionsCsvOcrUpload`               |
| 4     | CSV 読み込み   | `composables/transactions/use-ocr-*-converter.ts`            | `parseCsvFile()`                           |
| 5     | CSV→JSON 変換  | `composables/transactions/use-ocr-*-converter.ts`            | `convertToApiFormat()`                     |
| 6     | POST API       | `composables/transactions/use-ocr-conversion-api.ts`         | `convertCreditOcr()` / `convertDebitOcr()` |
| 7     | サーバー検証   | バックエンド                                                 | Backend API                                |
| 8     | レスポンス     | `types/ocr.ts`                                               | `OcrConversionResponse`                    |
| 9     | JSON→CSV       | `composables/transactions/use-ocr-*-converter.ts`            | `exportToCsv()`                            |
| 10    | ダウンロード   | `components/containers/transactions/csv/*/ocr-converter.vue` | `handleDownload()`                         |
| Error | エラー処理     | `composables/use-api-error-handling.ts`                      | `handleApiError()`                         |

## 🎯 シーケンス図との完全一致

### ✅ 一致している点

1. **CSV 読み込み → JSON 変換のフロー**

   - フロントエンドで CSV パース後、JSON 整形して API 送信

2. **API エンドポイント**

   - POST 方式で JSON ペイロード送信
   - 変換専用エンドポイント (`/credits/csv/convert`, `/debits/csv/convert`)

3. **レスポンスハンドリング**

   - 成功データ/警告/エラー明細を含む JSON レスポンス
   - `converted_count`, `error_count` で結果を明示

4. **結果出力**

   - JSON→CSV に再変換してダウンロード
   - タイムスタンプ付きファイル名

5. **エラーハンドリング**
   - 4xx/5xx エラー時の適切な処理
   - リトライ案内/エラーメッセージ表示

### 📝 補足事項

- **文字コード**: UTF-8 を基本とし、必要に応じて Shift-JIS 対応可能
- **データ検証**: サーバー側で実施 (重複チェック、権限確認等)
- **部分成功対応**: 一部データのみ変換成功時も適切に処理
- **UI/UX**: ドラッグ&ドロップ、進捗表示、結果ダイアログで使いやすさを重視

## ✨ 追加実装された機能

シーケンス図以外で追加実装:

1. **ドラッグ&ドロップ UI** - より直感的な操作
2. **変換結果ダイアログ** - 成功率の視覚化
3. **タイムスタンプ付きファイル名** - ダウンロードファイルの管理しやすさ
4. **段階的なエラー表示** - スナックバー + ダイアログで詳細確認可能
5. **ローディング状態管理** - 変換中の重複実行防止

## 🔍 確認方法

### 動作確認手順

1. `/transactions/csv` にアクセス
2. 入金/出金タブを選択
3. OCR 変換カードにリチェルカ OCR の CSV をドロップ
4. 「変換実行」ボタンをクリック
5. 結果ダイアログで成功/エラー件数を確認
6. 「CSV ダウンロード」で変換結果を取得

### エラーケース確認

- 空の CSV ファイル
- 不正なフォーマットの CSV
- ネットワークエラー
- API バリデーションエラー (4xx)
- サーバーエラー (5xx)

## 📊 結論

**✅ 実装はシーケンス図に完全準拠しています**

すべてのステップが適切に実装されており、エラーハンドリングも含めて要件を満たしています。
