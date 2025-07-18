<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: '建設業種マスター',
      to: '/masters/industries',
    },
    {
      title: '建設業種マスターの編集',
      to: '/masters/industries/${id}/edit',
    },
  ],
})
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択した建設業種マスター詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersIndustriesEditForm />
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/masters/industries">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
