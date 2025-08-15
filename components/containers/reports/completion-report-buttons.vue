<script setup lang="ts">
withDefaults(
  defineProps<{
    loading: boolean
    selectedList: number[]
  }>(),
  {
    loading: false,
  }
)

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)

const hasCompletedReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => obj.isDone)
)

const hasIncompleteReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => !obj.isDone)
)

type Emit = {
  'report-execution': []
  'report-cancel': []
}
const emit = defineEmits<Emit>()

const reportExecution = () => {
  emit('report-execution')
}

const cancelReport = () => {
  emit('report-cancel')
}
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="success"
      :disabled="hasCompletedReports || loading"
      @click="reportExecution"
    >
      完成報告する
    </v-btn>
    <v-btn
      color="error"
      :disabled="hasIncompleteReports || loading"
      @click="cancelReport"
    >
      完成報告を取り消す
    </v-btn>
  </div>
</template>
