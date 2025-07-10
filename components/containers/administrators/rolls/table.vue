<script setup lang="ts">
// サンプルデータ
const items = [
  {
    id: 1,
    role: '役員／部門長',
    transaction: true,
    order: true,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: false,
    masterManageDepartment: true,
  },
  {
    id: 2,
    role: '各部経理担当',
    transaction: true,
    order: true,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: false,
    masterManageDepartment: true,
  },
  {
    id: 3,
    role: '営業部',
    transaction: true,
    order: true,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: false,
    masterManageDepartment: true,
  },
  {
    id: 4,
    role: '管理部門',
    transaction: true,
    order: false,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: false,
    masterManageDepartment: true,
  },
  {
    id: 5,
    role: '各部門一般社員',
    transaction: false,
    order: true,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: false,
    masterManageDepartment: true,
  },
  {
    id: 6,
    role: '管理者',
    transaction: true,
    order: true,
    orderMerge: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    masterManageAdmin: true,
    masterManageDepartment: true,
  },
]

const fetching = ref(false)
</script>

<template>
  <UiAdministratorsRollsTable :items :loading="fetching" />
</template>
