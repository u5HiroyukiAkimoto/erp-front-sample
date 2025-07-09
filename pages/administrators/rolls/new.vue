<script setup lang="ts">
import type { UserData as UsersEditData } from '@/components/containers/users/edit/types'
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
      title: '権限グループの新規登録',
      to: '/administrators/rolls/new',
    },
  ],
})

const formData = defineModel<UsersEditData>({
  default: {
    lastName: '',
    firstName: '',
    userNumber: '',
    email: '',
    departmentName: null,
    departmentNumber: null,
    authorityGroup: null,
  },
})

const fetching = ref(false)
</script>
<template>
  <UiLoading :is-fetching="fetching" />

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          権限グループ新規登録
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersAdministratorsRollsEditForm v-model="formData" />
    </v-card-item>
  </v-card>

  <v-btn color="primaryDark" class="mt-4" to="/administrators/rolls">
    <v-icon left class="mr-2">mdi-arrow-left</v-icon>
    一覧へ戻る
  </v-btn>
</template>
