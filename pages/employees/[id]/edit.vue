<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-clipboard-account',
  breadcrumbs: [
    {
      title: 'ユーザー管理',
      to: '/employees',
    },
    {
      title: 'ユーザーの編集',
      to: '/employees/${id}/edit',
    },
  ],
})
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択したユーザー詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersEmployeesEditForm />
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/employees">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
