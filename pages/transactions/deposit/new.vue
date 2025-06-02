<script setup lang="ts">
definePageMeta({
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '入金の新規登録',
      to: '',
    },
  ],
})

const onClickToList = () => {
  navigateTo('/transactions')
}
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2"
        >登録データ詳細
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersTransactionsDepositForm />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="onClickToList">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
