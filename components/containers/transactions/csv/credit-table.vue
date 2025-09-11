<script setup lang="ts">
const creditStore = useCreditCsvStore()
const { completeItems } = storeToRefs(creditStore)

const perPage = 5
const loading = ref(false)
const isModalOpen = ref(false)

const selectedCreditId = ref<CreditCsvCompletedData['id'] | null>(null)

const onClickRow = (itemId: CreditCsvCompletedData['id']) => {
  selectedCreditId.value = itemId
  isModalOpen.value = true
}

const selectedCredit = computed(() => {
  return completeItems.value.find((item) => item.id === selectedCreditId.value) || null
})
</script>

<template>
  <UiTransactionsCsvCreditTable
    :items="completeItems"
    :per-page="perPage"
    :loading="loading"
    @click:row="onClickRow"
  />

  <UiTransactionsCsvCreditModal
    v-model:is-open="isModalOpen"
    :open-data="selectedCredit"
    :orders="[]"
    :suppliers="[]"
  />
</template>
