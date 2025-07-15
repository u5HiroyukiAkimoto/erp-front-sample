<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-account-circle',
  breadcrumbs: [
    {
      title: '管理者管理',
      to: '/administrators',
    },
    {
      title: '権限グループ管理',
      to: '/administrators/roles',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/administrators/roles/new">
      権限グループ新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersRolesTable :fetching="fetching" />
  </div>
</template>
