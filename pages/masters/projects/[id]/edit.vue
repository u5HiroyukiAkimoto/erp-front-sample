<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters',
    },
    {
      title: 'プロジェクトマスター',
      to: '/masters/projects',
    },
    {
      title: 'プロジェクトマスターの編集',
      to: '/masters/projects/${id}/edit',
    },
  ],
})
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択したプロジェクトマスター詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersProjectsEditForm />
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/masters/projects">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
