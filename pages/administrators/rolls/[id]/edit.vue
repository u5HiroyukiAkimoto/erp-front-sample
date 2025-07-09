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
      to: '/administrators/rolls',
    },
    {
      title: '権限グループの編集',
      to: '/administrators/rolls/${id}/edit',
    },
  ],
})
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択した権限グループ詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersAdministratorsRollsEditForm />
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/administrators/rolls">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
