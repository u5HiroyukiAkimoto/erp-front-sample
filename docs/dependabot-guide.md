# Dependabot 設定ガイド

このドキュメントでは、プロジェクトに設定された Dependabot の機能と運用方法について説明します。

## 📋 目次

1. [Dependabot とは](#dependabotとは)
2. [設定された機能](#設定された機能)
3. [自動マージの仕組み](#自動マージの仕組み)
4. [運用方法](#運用方法)
5. [トラブルシューティング](#トラブルシューティング)

## Dependabot とは

Dependabot は GitHub が提供する機能で、プロジェクトの依存関係を自動的に監視し、新しいバージョンが利用可能になったときにプルリクエストを作成します。

### 主な利点

- **セキュリティ向上**: 脆弱性のあるパッケージを迅速に更新
- **最新機能の活用**: 新機能やパフォーマンス改善を自動で取り込み
- **メンテナンス負荷軽減**: 手動での依存関係更新作業が不要

## 設定された機能

### 1. 自動更新スケジュール

- **実行日時**: 毎週月曜日 10:00 (JST)
- **対象**:
  - npm/pnpm パッケージ (package.json)
  - GitHub Actions (workflows/\*.yml)

### 2. 更新ポリシー

| 更新タイプ               | 動作         | 説明                         |
| ------------------------ | ------------ | ---------------------------- |
| パッチ (1.0.0 → 1.0.1)   | 自動マージ   | バグ修正のみ                 |
| マイナー (1.0.0 → 1.1.0) | 自動マージ   | 新機能追加（下位互換性あり） |
| メジャー (1.0.0 → 2.0.0) | 手動レビュー | 破壊的変更の可能性           |

### 3. PR 制限設定

- **同時 PR 数**: 最大 5 個 (npm), 最大 2 個 (GitHub Actions)
- **除外設定**: メジャーバージョン更新は通知のみ

## 自動マージの仕組み

### 実行条件

1. **Dependabot による作成**: PR の作成者が `dependabot[bot]`
2. **更新タイプ**: パッチまたはマイナーバージョン
3. **テスト成功**: 以下のすべてが成功
   - ESLint (`pnpm run lint`)
   - ユニットテスト (`pnpm run test`)
   - ビルドテスト (`pnpm run build-dev`)

### 自動マージフロー

```mermaid
flowchart TD
    A[Dependabot PR作成] --> B{更新タイプ確認}
    B -->|パッチ/マイナー| C[テスト実行]
    B -->|メジャー| D[承認のみ<br>手動マージ必要]
    C --> E{テスト結果}
    E -->|成功| F[自動承認・マージ]
    E -->|失敗| G[手動確認必要]
```

## 運用方法

### 開発者の対応

#### パッチ・マイナー更新

- **基本**: 何もする必要なし（自動処理）
- **失敗時**: テストエラーを確認し、必要に応じて修正

#### メジャー更新

1. **PR の確認**: 変更内容とリリースノートを確認
2. **ローカルテスト**:
   ```bash
   git checkout dependabot/npm_and_yarn/package-name-X.X.X
   pnpm install
   pnpm run lint
   pnpm run test
   pnpm run build-dev
   ```
3. **動作確認**: アプリケーションの動作確認
4. **コード修正**: 必要に応じて破壊的変更への対応
5. **手動マージ**: 問題なければマージ実行

#### メジャー更新の追加注意点

- **CHANGELOG の詳細確認**: 破壊的変更の内容を理解
- **マイグレーションガイド**: 公式ドキュメントを確認
- **E2E テスト**: `pnpm run test:e2e` の実行を推奨
- **段階的デプロイ**: 可能であれば開発環境での事前確認

### 監視とメンテナンス

#### 週次チェック項目

- [ ] 自動マージされた PR の確認
- [ ] 失敗した PR の原因調査
- [ ] メジャー更新 PR のレビュー状況確認

#### 月次チェック項目

- [ ] Dependabot 設定の見直し
- [ ] 除外パッケージの再評価
- [ ] セキュリティアラートの確認

## トラブルシューティング

### よくある問題と対処法

#### 1. 自動マージが動作しない

**原因と対処法**:

- リポジトリ設定で auto-merge が無効 → Settings > General > Pull Requests で有効化
- GitHub Actions の権限不足 → リポジトリの Actions 権限を確認
- ブランチ保護ルールの設定 → 必要に応じて Dependabot を除外

#### 2. テストが失敗する

**原因と対処法**:

- 依存関係の破壊的変更 → 手動でコード修正
- テスト環境の問題 → CI ログを確認し、環境を修正
- タイムアウト → テスト時間の調整

#### 3. 大量の PR が作成される

**対処法**:

- `.github/dependabot.yml`の`open-pull-requests-limit`を調整
- 特定パッケージの除外設定を追加
- 更新頻度の調整（weekly → monthly）

### 緊急時の対応

#### Dependabot 無効化

```bash
# .github/dependabot.ymlファイルを一時的にリネーム
mv .github/dependabot.yml .github/dependabot.yml.disabled
```

#### 特定パッケージの除外

```yaml
# .github/dependabot.yml
ignore:
  - dependency-name: 'problem-package'
    versions: ['>=2.0.0']
```

## 参考リンク

- [Dependabot 公式ドキュメント](https://docs.github.com/ja/code-security/dependabot)
- [自動マージの設定](https://docs.github.com/ja/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request)
- [セマンティックバージョニング](https://semver.org/lang/ja/)
