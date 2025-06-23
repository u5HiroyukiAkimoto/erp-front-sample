<script setup lang="ts">
const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)

const route = useRoute()
const onClickToEditPage = () => {
  navigateTo(`/orders/${route.params.id}/edit`)
}
</script>

<template>
  <UiOrdersShowDisplay :items="order" @to-edit-page="onClickToEditPage" />
</template>
