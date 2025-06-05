<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
  ],
})

const onClickCreditPage = () => {
  navigateTo('/transactions/credit/new')
}

const onClickDebitPage = () => {
  navigateTo('/transactions/debit/new')
}
const onClickCsvPage = () => {
  navigateTo('/transactions/csv')
}
</script>

<template>
  <div class="flex items-center mb-4">
    <v-icon class="mr-2" color="primary">mdi-cash-multiple</v-icon>
    <h1 class="text-2xl font-bold">入出金管理</h1>
  </div>

  <!-- 入出金情報の登録ボタン -->
  <div class="mb-4">
    <div class="flex justify-end gap-2">
      <v-btn color="primaryDark" @click="onClickCreditPage">
        入金新規登録
        <v-icon class="ml-2">mdi-plus</v-icon>
      </v-btn>

      <v-btn color="primaryDark" @click="onClickDebitPage">
        出金新規登録
        <v-icon class="ml-2">mdi-plus</v-icon>
      </v-btn>

      <v-btn color="primaryDark" @click="onClickCsvPage">
        CSVインポート
        <v-icon class="ml-2">mdi-plus</v-icon>
      </v-btn>
    </div>
  </div>

  <div class="mb-4">
    <ContainersTransactionsSearch />
  </div>
  <ContainersTransactionsTable />
</template>
