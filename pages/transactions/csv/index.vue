<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: 'CSVインポート',
    },
  ],
})

const onClickCreditPage = () => {
  navigateTo('/transactions/credit/new')
}

const onClickDebitPage = () => {
  navigateTo('/transactions/debit/new')
}
</script>

<template>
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
    </div>
  </div>

  <div class="mb-4">
    <ContainersTransactionsCsvImport />
  </div>
  <ContainersTransactionsCsvTable />
</template>
