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
      to: `/orders/merge/${route.params.sourceOrderId}`,
    },
    {
      title: '選択結果',
      to: `/orders/merge/${route.params.sourceOrderId}/${route.params.targetOrderId}`,
    },
    {
      title: 'オーダー内容変更',
    },
  ]
})

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrder, targetOrder } = storeToRefs(orderMergeTransactionStore)

const targetCode = computed(() =>
  route.query.targetOrderCode
    ? String(route.query.targetOrderCode)
    : targetOrder.value.code
)

const onClickBack = () => {
  const sourceOrderId = route.params.sourceOrderId
  navigateTo(`/orders/merge/${sourceOrderId}`)
}

const onClickMigrate = () => {
  const sourceOrderId = route.params.sourceOrderId
  const targetOrderId = route.params.targetOrderId
  navigateTo(`/orders/merge/${sourceOrderId}/${targetOrderId}/migrate`)
}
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
      @click="onClickBack"
    >
      オーダーを選び直す
    </v-btn>

    <v-btn
      color="primaryDark"
      variant="flat"
      prepend-icon="mdi-pencil"
      @click="onClickMigrate"
    >
      オーダー内容を変更
    </v-btn>
  </div>
</template>
