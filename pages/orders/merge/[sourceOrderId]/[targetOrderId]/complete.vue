<script setup lang="ts">
const route = useRoute()

const orderMergeStore = useOrderMergeStore()
const { sourceOrder, targetOrder } = storeToRefs(orderMergeStore)
const { fetchSourceOrder, fetchTargetOrder } = orderMergeStore

definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
})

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
      to: `/orders/merge/${sourceOrderId.value}/${targetOrderId.value}/migrate`,
    },
    {
      title: 'オーダー内容変更結果',
    },
  ]

  await Promise.all([
    fetchSourceOrder(sourceOrderId.value),
    fetchTargetOrder(targetOrderId.value),
  ])
})

const sourceOrderId = computed(() => route.params.sourceOrderId as string)
const targetOrderId = computed(() => route.params.targetOrderId as string)
</script>
<template>
  <v-alert
    class="mb-6"
    text="オーダー内容の変更が完了しました。"
    type="info"
    variant="tonal"
  />

  <div class="mb-10">
    <v-card class="mb-4">
      <v-card-item>
        <v-card-title class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            {{ sourceOrder?.code }} の詳細
          </span>
        </v-card-title>

        <div class="mb-4">
          <ContainersOrdersMergeTransactionsSourceTable />
        </div>
      </v-card-item>
    </v-card>
  </div>

  <v-card>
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

  <div class="mt-24 flex justify-center gap-12">
    <v-btn
      color="primaryDark"
      variant="flat"
      prepend-icon="mdi-arrow-left"
      to="/orders/merge"
    >
      一覧に戻る
    </v-btn>
  </div>
</template>
