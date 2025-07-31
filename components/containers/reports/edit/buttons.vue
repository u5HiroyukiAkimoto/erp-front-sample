<script setup lang="ts">
const reset = () => {
  // リセットの処理
}

const submit = () => {
  // 提出の処理
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="error" @click="reset"> 完成報告を取り消す </v-btn>

    <v-btn color="success" @click="submit"> 完成報告をする </v-btn>
  </div>
</template>
