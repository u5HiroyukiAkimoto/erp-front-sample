<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { visible, color, timeout, message } = storeToRefs(snackbarStore)
const { hideMessage } = snackbarStore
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
          <!-- ジョブアラート表示 -->
          <ContainersJobsManager>
            <template #default="{ jobs, onDismiss }">
              <UiJobsAlert :jobs="jobs" @dismiss="onDismiss" />
            </template>
          </ContainersJobsManager>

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
