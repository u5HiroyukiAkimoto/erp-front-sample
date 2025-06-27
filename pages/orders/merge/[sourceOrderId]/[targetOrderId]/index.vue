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
    },
  ]
})

const sourceOrderId = computed(() => route.params.sourceOrderId)
const targetOrderId = computed(() => route.params.targetOrderId)

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrder, targetOrder } = storeToRefs(
  orderMergeTransactionStore
)

const targetCode = computed(() =>
  route.query.targetOrderCode
    ? String(route.query.targetOrderCode)
    : targetOrder.value.code
)
</script>
<template>
  <div class="mb-10">
    <v-card class="mb-4">
      <v-card-item>
        <v-card-title class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            {{ sourceOrder.code }} の詳細
          </span>
        </v-card-title>

        <div class="mb-4">
          <ContainersOrdersMergeTransactionsSourceTable />
        </div>
      </v-card-item>
    </v-card>
  </div>

  <v-card class="mb-4">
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

  <div class="flex justify-center gap-12 my-24">
    <v-btn
      color="primaryDark"
      variant="outlined"
      prepend-icon="mdi-arrow-left"
      :to="`/orders/merge/${sourceOrderId}`"
    >
      オーダーを選び直す
    </v-btn>

    <v-btn
      color="primaryDark"
      variant="flat"
      prepend-icon="mdi-pencil"
      :to="`/orders/merge/${sourceOrderId}/${targetOrderId}/migrate`"
    >
      オーダー内容を変更
    </v-btn>
  </div>
</template>
