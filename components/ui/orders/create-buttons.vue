<script setup lang="ts">
const route = useRoute()
const isCurrentPath = (path: string) => route.path === path
const LINK_PATH = {
  new: '/orders/new',
  csv: '/orders/csv',
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.new)"
      color="primaryDark"
      :to="LINK_PATH.new"
    >
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn
      v-if="!isCurrentPath(LINK_PATH.csv)"
      color="primaryDark"
      :to="LINK_PATH.csv"
    >
      CSV新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>
</template>
