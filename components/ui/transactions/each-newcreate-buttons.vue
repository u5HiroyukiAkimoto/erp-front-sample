<script setup lang="ts">
const onClickTransactionRegisterDepositNewCreate = () => {
  // 入金情報登録ページへ遷移
  navigateTo({ path: '/transactions/deposit/new' })
}
const onClickTransactionRegisterPaymentNewCreate = () => {
  // 出金情報登録ページへ遷移
  navigateTo({ path: '/transactions/payment/new' })
}
const onClickTransactionRegisterBulkCSVCreate = () => {
  // CSV一括登録ページへ遷移
  navigateTo({ path: '/transactions/csv' })
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn
      color="primaryDark"
      @click="onClickTransactionRegisterDepositNewCreate"
    >
      新規入金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn
      color="primaryDark"
      @click="onClickTransactionRegisterPaymentNewCreate"
    >
      新規出金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" @click="onClickTransactionRegisterBulkCSVCreate">
      CSV一括登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>
</template>
