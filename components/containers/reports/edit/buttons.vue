<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { report } = storeToRefs(reportEditStore)

const isCompleted = computed(() => report.value.status === '完成')

const reset = () => {
  // リセットの処理
}

const submit = () => {
  // 提出の処理
}
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn color="error" :disabled="!isCompleted" @click="reset">
      完成報告を取り消す
    </v-btn>

    <v-btn color="success" :disabled="isCompleted" @click="submit">
      完成報告をする
    </v-btn>
  </div>
</template>
