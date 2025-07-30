<script setup lang="ts">
const route = useRoute()

definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
})

const orderMergeStore = useOrderMergeStore()
const { fetchSourceOrder, fetchTargetOrder } = orderMergeStore
const { targetOrder, sourceOrder } =
  storeToRefs(orderMergeStore)

// MEMO: definePageMetaだとuseRouteが使えないためonMountedで設定
onMounted(async () => {
  route.meta.breadcrumbs = [
    {
      title: '原価付替',
      to: '/orders/merge',
    },
    {
      title: '取り込み先選択',
      to: `/orders/merge/${sourceOrderId.value}`,
    },
    {
      title: '選択結果',
      to: `/orders/merge/${sourceOrderId.value}/${targetOrderId.value}`,
    },
    {
      title: 'オーダー内容変更',
    },
  ]

  await Promise.all([
    fetchSourceOrder(sourceOrderId.value),
    fetchTargetOrder(targetOrderId.value),
  ])
})

const sourceOrderId = computed(() => route.params.sourceOrderId as string)
const targetOrderId = computed(() => route.params.targetOrderId as string)

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { selectedSourceTransactions, sourceDebitsForSave } = storeToRefs(orderMergeTransactionStore)
const {
  moveToTargetOrders,
  postMergeTransactions,
  fetchSourceTransactionsData,
  fetchTargetTransactionsData,
  resetTransactions,
} = orderMergeTransactionStore

const selectedOrderCount = computed(
  () => selectedSourceTransactions.value.length
)

const onMove = () => {
  moveToTargetOrders(targetOrder.value)
}

const onReset = async () => {
  if (!confirm('データをリセットしますか？移動した内容は元に戻ります。')) return

  try {
    // トランザクションストアのデータをリセット
    resetTransactions()

    // ソースとターゲットのトランザクションデータを再取得
    const sourceParams = { 'order-ids': [sourceOrderId.value] }
    const targetParams = { 'order-ids': [targetOrderId.value] }

    await Promise.all([
      fetchSourceTransactionsData(sourceParams),
      fetchTargetTransactionsData(targetParams),
    ])
  } catch (error) {
    handleApiError(error, 'データのリセットに失敗しました。')
  }
}

const { handleApiError } = useApiErrorHandling()
const postMergeTargetTransactions = async () => {
  const sourceId = Number(sourceOrderId.value)
  const targetId = Number(targetOrderId.value)
  try {
    await postMergeTransactions(sourceId, targetId)
  } catch (error) {
    handleApiError(error, 'オーダー内容の変更に失敗しました。')
    return
  }
}

const onSubmit = async () => {
  if (!confirm('オーダー内容を変更しますか？')) return

  await postMergeTargetTransactions()
  navigateTo({
    path: `/orders/merge/${sourceOrderId.value}/${targetOrderId.value}/complete`,
  })
}
</script>
<template>
  <div class="mb-10">
    <v-card class="mb-4">
      <v-card-item>
        <v-card-title class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            {{ sourceOrder?.code }} の詳細
          </span>
        </v-card-title>

        <div class="mb-4">
          <v-alert
            text="原価付替ができるのは、出金データでマイナス計上されていないデータのみです。"
            type="warning"
            variant="tonal"
          />

          <ContainersOrdersMergeTransactionsMigrateTable />
        </div>
      </v-card-item>
    </v-card>
  </div>

  <div class="flex items-center justify-center gap-8 mb-4">
    <span class="text-lg font-bold">{{ selectedOrderCount }} 件 選択中</span>
    <div class="flex gap-4">
      <v-btn
        color="primaryDark"
        prepend-icon="mdi-arrow-down-circle"
        :disabled="selectedOrderCount === 0"
        @click="onMove"
      >
        データを移動する
      </v-btn>
      <v-btn
        variant="outlined"
        prepend-icon="mdi-refresh"
        :disabled="selectedOrderCount === 0"
        @click="onReset"
      >
        リセット
      </v-btn>
    </div>
  </div>

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          {{ targetOrder?.code }} の詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersOrdersMergeTransactionsTargetTable />
      </div>
    </v-card-item>
  </v-card>

  <div class="mt-6 mb-16">
    <v-alert
      class="mb-6"
      text="オーダー内容を移動すると、入出金詳細情報は移動先の情報に変更されます。保存ボタンを押す前に変更内容を確認してください。"
      type="warning"
      variant="tonal"
    />

    <div class="flex justify-center gap-12">
      <v-btn
        color="primaryDark"
        variant="flat"
        prepend-icon="mdi-pencil"
        :disabled="sourceDebitsForSave.length === 0"
        @click="onSubmit"
      >
        オーダー内容の変更を保存する
      </v-btn>
    </div>
  </div>
</template>
