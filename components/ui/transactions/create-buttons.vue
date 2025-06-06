<script setup lang="ts">
const LINK_PATH = {
  credit: '/transactions/credit/new',
  debit: '/transactions/debit/new',
  csv: '/transactions/csv',
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" :to="LINK_PATH.credit">
      新規入金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" :to="LINK_PATH.debit">
      新規出金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" :to="LINK_PATH.csv">
      CSV一括登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>
</template>
