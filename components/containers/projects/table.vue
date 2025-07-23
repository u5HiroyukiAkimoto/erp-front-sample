<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchProjectList()
  fetching.value = false
})

const projectStore = useProjectStore()
const { fetchProjects } = projectStore
const { projects } = storeToRefs(projectStore)

const fetchProjectList = async () => {
  try {
    await fetchProjects()
  } catch (error) {
    handleApiError(error, 'プロジェクトデータの取得に失敗しました。')
  }
}
</script>

<template>
  <UiProjectsTable :items="projects" :loading="fetching" />
</template>
