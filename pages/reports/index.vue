<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
    },
  ],
})

const processedReports = [
  {
    type: '未成',
    // type: '完成',
    key_2: 'ORD-11111',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考A',
  },
  {
    type: '未成',
    // type: '完成',
    key_2: 'ORD-22222',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考B',
  },
  {
    type: '未成',
    // type: '完成',
    key_2: 'ORD-33333',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考C',
  },
]

const isCompletionReportOnly = computed(() => {
  return (
    processedReports.filter((obj) => obj.type === '完成').length !==
    processedReports.length
  )
})
const isCancelCompletionReportOnly = computed(() => {
  return (
    processedReports.filter((obj) => obj.type === '未成').length !==
    processedReports.length
  )
})

const fetching = ref(false)
</script>

<template>
  <div>
    <div class="mb-4">
      <ContainersReportsSearch v-model="fetching" />
    </div>

    <div class="mb-4">
      <ContainersReportsTable :loading="fetching" />
    </div>
    <div class="mb-4 text-right">
      <v-btn
        color="success"
        variant="flat"
        prepend-icon="mdi-pencil"
        class="mr-4"
        :disabled="isCancelCompletionReportOnly"
      >
        完成報告する
      </v-btn>
      <v-btn
        color="success"
        variant="flat"
        prepend-icon="mdi-pencil"
        :disabled="isCompletionReportOnly"
      >
        完成報告を取り消す
      </v-btn>
    </div>
  </div>
</template>
