<script setup lang="ts">
const route = useRoute()
const isCurrentPath = (path: string) => route.path === path

const LINK_PATH = {
  deposit: '/transactions/deposit/new',
  payment: '/transactions/payment/new',
  csv: '/transactions/csv',
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.deposit)"
      color="primaryDark"
      :to="LINK_PATH.deposit"
    >
      新規入金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.payment)"
      color="primaryDark"
      :to="LINK_PATH.payment"
    >
      新規出金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.csv)"
      color="primaryDark"
      :to="LINK_PATH.csv"
    >
      CSV一括登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>
</template>
