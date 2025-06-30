<script setup lang="ts">
const route = useRoute()

definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
})

// MEMO: definePageMetaだとuseRouteが使えないためonMountedで設定
onMounted(() => {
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
      to: `/orders/merge/${sourceOrderId.value}/${targetOrderId.value}?targetOrderCode=${targetCode.value}`,
    },
    {
      title: 'オーダー内容変更',
      to: `/orders/merge/${sourceOrderId.value}/${targetOrderId.value}/migrate`,
    },
    {
      title: 'オーダー内容変更結果',
    },
  ]
})

const sourceOrderId = computed(() => route.params.sourceOrderId)
const targetOrderId = computed(() => route.params.targetOrderId)

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrder, targetOrder } = storeToRefs(orderMergeTransactionStore)

const targetCode = computed(() =>
  route.query.targetOrderCode
    ? String(route.query.targetOrderCode)
    : targetOrder.value.code
)

const sourceOrderCode = computed(() =>
  route.query.sourceOrderCode
    ? String(route.query.sourceOrderCode)
    : sourceOrder.value.code
)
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
            {{ sourceOrderCode }} の詳細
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
          {{ targetCode }} の詳細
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
