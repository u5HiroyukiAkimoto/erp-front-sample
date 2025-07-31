<script setup lang="ts">
const route = useRoute()
const reportsId = route.params.id as string
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="error" :to="`/reports/${reportsId}/unpaid`">
      完成報告を取り消す
    </v-btn>

    <v-btn color="success" :to="`/reports/${reportsId}/inspection`">
      完成報告をする
    </v-btn>
  </div>
</template>
