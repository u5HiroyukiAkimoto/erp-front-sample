# 権限管理システム

このシステムは、ログインしているユーザーの権限に基づいてページアクセスや UI 要素の表示制御を行います。

## 概要

- **Store**: `stores/permissions/index.ts` - 権限情報の管理
- **Middleware**: `middleware/permissions.global.ts` - ページアクセス権限の自動チェック

## 自動権限取得

ユーザーがログイン後、初回ページアクセス時に自動的に以下の API を呼び出します：

```
GET /v1/employees/me
```

- パラメーター: なし
- 認証: header の id_token で自動認証
- 返却値: `RolesApiResponse`型の権限情報

## 使用方法

### 1. Store を直接使用した権限チェック

```typescript
<script setup>
  const permissionsStore = usePermissionsStore() const{' '}
  {(canAccessCreditDebit, canEditOrder, hasPermissions)} =
  storeToRefs(permissionsStore) const{' '}
  {(hasPermission, requirePermission, hasAnyPermission, hasAllPermissions)} =
  permissionsStore // 特定の権限をチェック if (canAccessCreditDebit.value){' '}
  {
    // 入出金管理にアクセス可能
  }
  // 動的な権限チェック if (hasPermission('system_admin_access')) {
    // 管理者権限がある
  }
  // 複数権限のチェック if (hasAnyPermission(['credit_debit_access',
  'report_access'])){' '}
  {
    // いずれかの権限がある
  }
  if (hasAllPermissions(['system_admin_access', 'department_master_access'])) {
    // すべての権限がある
  }
  // 権限を保証して処理実行 try{' '}
  {
    await requirePermission('edit_order_access')
    // オーダー編集権限がある場合のみ実行される
  }{' '}
  catch (error){' '}
  {
    // 権限がない場合のエラーハンドリング
  }
</script>
```

### 2. テンプレートでの権限による表示制御

```vue
<template>
  <!-- 入出金管理権限がある場合のみ表示 -->
  <v-btn v-if="canAccessCreditDebit" to="/transactions"> 入出金管理 </v-btn>

  <!-- システム管理者権限がある場合のみ表示 -->
  <v-menu v-if="canAccessSystemAdmin">
    <template v-slot:activator="{ props }">
      <v-btn v-bind="props">管理者メニュー</v-btn>
    </template>
    <!-- メニュー内容 -->
  </v-menu>
</template>

<script setup>
const permissionsStore = usePermissionsStore()
const { canAccessCreditDebit, canAccessSystemAdmin } =
  storeToRefs(permissionsStore)
</script>
```

### 3. ページレベルでの権限チェック

```typescript
// pages/orders/index.vue
<script setup>
const permissionsStore = usePermissionsStore()
const { ensurePermissionOrRedirect } = permissionsStore

// ページアクセス時に権限チェック
onMounted(async () => {
  const hasAccess = await ensurePermissionOrRedirect('edit_order_access', '/')
  if (!hasAccess) {
    // リダイレクトされる
    return
  }
  // 権限がある場合の処理
})
</script>
```

## 権限の種類

以下の権限が利用可能です：

- `credit_debit_access`: 入出金管理
- `report_access`: 報告書作成
- `inventory_access`: 在庫関連
- `edit_order_access`: オーダー ID 登録・編集
- `transfer_order_access`: 原価移し替え
- `corporate_master_access`: 管理本部系マスタ管理
- `department_master_access`: 部門系マスタ管理
- `budget_access`: 予算書
- `construction_access`: 工事台帳システム
- `storage_access`: 電帳ストレージ
- `system_admin_access`: 管理者管理

## ページアクセス制御

middleware により以下のパスで自動的に権限チェックが行われます：

- `/transactions/*` → `credit_debit_access`
- `/orders/*` → `edit_order_access`
- `/employees/*` → `department_master_access`
- `/administrators/*` → `system_admin_access`

権限がない場合は 403 エラーページが表示されます。

## キャッシュ機能

権限情報は 5 分間キャッシュされ、不要な API 呼び出しを削減します。

強制的に権限情報を再取得したい場合：

```typescript
const permissionsStore = usePermissionsStore()
const { refreshPermissions } = permissionsStore
await refreshPermissions()
```

## ログアウト時の処理

ログアウト時に権限情報は自動的にクリアされます。

## テスト

権限管理機能のテストは以下のファイルで実装されています：

- `stores/permissions/__test__/index.test.ts`

```bash
npm run test
```
