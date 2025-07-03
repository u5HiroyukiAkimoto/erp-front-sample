<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-clipboard-account',
  breadcrumbs: [
    {
      title: 'ユーザー管理',
      to: '/users',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/users/new">
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersUsersSearch v-model="fetching" />
  </div>
  <div class="mb-4">
    <ContainersUsersTable :fetching="fetching" />
  </div>
</template>
