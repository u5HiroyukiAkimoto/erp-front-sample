<script setup lang="ts"></script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/transactions/deposit/new">
      新規入金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" to="/transactions/payment/new">
      新規出金登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" to="/transactions/csv">
      CSV一括登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>
</template>
