<script setup lang="ts">
// サンプルデータ
const items = [
  {
    id: 1,
    role: '役員／部門長',
    cash: true,
    order: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: false,
    masterManage: false,
  },
  {
    id: 2,
    role: '各部経理担当',
    cash: true,
    order: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: false,
    masterManage: false,
  },
  {
    id: 3,
    role: '営業部',
    cash: true,
    order: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: false,
    masterManage: false,
  },
  {
    id: 4,
    role: '管理部門',
    cash: true,
    order: false,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: true,
    masterManage: false,
  },
  {
    id: 5,
    role: '各部門一般社員',
    cash: false,
    order: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: false,
    masterManage: false,
  },
  {
    id: 6,
    role: '管理者',
    cash: true,
    order: true,
    report: true,
    progress: true,
    storage: true,
    stockImport: true,
    adminManage: true,
    masterManage: true,
  },
]

const fetching = ref(false)
</script>

<template>
  <UiAdministratorsRollsTable :items :loading="fetching" />
</template>
