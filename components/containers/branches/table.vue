<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchBranchList()
  fetching.value = false
})

const branchStore = useBranchStore()
const { fetchBranches } = branchStore
const { branches } = storeToRefs(branchStore)

const fetchBranchList = async () => {
  try {
    await fetchBranches()
  } catch (error) {
    handleApiError(error, '拠点データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiBranchesTable :items="branches" :loading="fetching" />
</template>
