<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '入金の詳細',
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
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          登録データ詳細
        </span>
      </v-card-title>

      <ContainersTransactionsDepositForm :is-editable="false" />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="onClickToList">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
