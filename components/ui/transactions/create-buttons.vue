<script setup lang="ts">
const route = useRoute()
const isCurrentPath = (path: string) => route.path === path
const LINK_PATH = {
  top: '/transactions',
  credit: '/transactions/credit/new',
  debit: '/transactions/debit/new',
  csv: '/transactions/csv',
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.credit)"
      color="primaryDark"
      :to="LINK_PATH.credit"
    >
      新規入金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.debit)"
      color="primaryDark"
      :to="LINK_PATH.debit"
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
    <ContainersTransactionsCsvDownload v-if="isCurrentPath(LINK_PATH.top)" />
  </div>
</template>
