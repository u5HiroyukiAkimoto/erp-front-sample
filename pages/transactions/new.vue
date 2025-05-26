<script setup lang="ts">
// ページコンポーネントは基本的にコンテナコンポーネントを呼び出すだけの薄い層
</script>

<template>
  <div>
    <div class="flex items-center mb-4">
      <v-icon class="mr-2" color="primary">mdi-cash-multiple</v-icon>
      <h1 class="text-2xl font-bold">入金情報の登録</h1>
    </div>
    <div class="mb-4">
      <ContainersTransactionsNew />
    </div>
  </div>
</template>
