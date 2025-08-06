<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { hasPendingRecords, hasCompletedRecords } = storeToRefs(reportEditStore)

const reset = () => {
  // 完成報告の取り消し処理
  console.log('完成報告を取り消します')
}

const submit = () => {
  // 完成報告の提出処理
  console.log('完成報告をします')
}
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn color="error" :disabled="!hasCompletedRecords" @click="reset">
      完成報告を取り消す
    </v-btn>

    <v-btn color="success" :disabled="!hasPendingRecords" @click="submit">
      完成報告をする
    </v-btn>
  </div>
</template>
