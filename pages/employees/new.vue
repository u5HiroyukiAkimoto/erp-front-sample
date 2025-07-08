<script setup lang="ts">
import type { UserData as UsersEditData } from '@/components/containers/employees/edit/types'
definePageMeta({
  pageIcon: 'mdi-clipboard-account',
  breadcrumbs: [
    {
      title: 'ユーザー管理',
      to: '/employees',
    },
    {
      title: 'ユーザーの新規登録',
      to: '/employees/new',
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
          登録データ詳細
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersEmployeesEditForm v-model="formData" />
    </v-card-item>
  </v-card>

  <v-btn color="primaryDark" class="mt-4" to="/employees">
    <v-icon left class="mr-2">mdi-arrow-left</v-icon>
    一覧へ戻る
  </v-btn>
</template>
