<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { visible, color, timeout, message } = storeToRefs(snackbarStore)
const { hideMessage, showError } = snackbarStore

// ジョブ復元処理
const { initializeJobs } = useJobRestore()

// マウント時にジョブを復元
onMounted(() => {
  // 少し遅延させて確実に初期化を行う
  setTimeout(async () => {
    try {
      await initializeJobs()
    } catch (error) {
      console.error('ジョブ復元中にエラーが発生しました:', error)
      showError('ジョブの復元に失敗しました。ページを再読み込みしてください。')
    }
  }, 500)
})
</script>

<template>
  <NuxtLoadingIndicator />
  <v-app>
    <v-layout class="flex-wrap">
      <ContainersLayoutsHeader />
      <UiLayoutsNavigationDrawer />

      <v-main class="mt-0">
        <div
          class="fixed w-full z-10 bg-white shadow-sm border-b border-gray-200"
        >
          <div class="px-4 py-2">
            <UiLayoutsBreadcrumbs />
          </div>
        </div>

        <div class="mt-20 p-4">
          <ContainersJobsManager />

          <slot />
        </div>
        <UiLayoutsFooter />
      </v-main>
    </v-layout>

    <!-- グローバルスナックバー -->
    <v-snackbar
      v-model="visible"
      :color="color"
      :timeout="timeout"
      location="top"
    >
      {{ message }}
      <template #actions>
        <v-btn variant="text" @click="hideMessage()"> 閉じる </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>
