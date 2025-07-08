<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-clipboard-account',
  breadcrumbs: [
    {
      title: 'ユーザー管理',
      to: '/employees',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/employees/new">
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersEmployeesSearch v-model="fetching" />
  </div>
  <div class="mb-4">
    <ContainersEmployeesTable :fetching="fetching" />
  </div>
</template>
