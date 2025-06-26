<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '原価付替',
      to: '/orders/merge',
    },
    {
      title: '取り込み先選択',
    },
    {
      title: '選択結果',
    },
  ],
})

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrder, targetOrder } = storeToRefs(orderMergeTransactionStore)

const route = useRoute()
const targetCode = computed(() =>
  route.query.target_order_code
    ? String(route.query.target_order_code)
    : targetOrder.value.code
)

const onClickBack = () => {
  const sourceOrderId = route.params.source_order_id
  navigateTo(`/orders/merge/${sourceOrderId}`)
}

const onClickMigrate = () => {
  const sourceOrderId = route.params.source_order_id
  const targetOrderId = route.params.target_order_id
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
