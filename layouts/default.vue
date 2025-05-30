<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { visible, color, timeout, message } = storeToRefs(snackbarStore)
const { hideMessage } = snackbarStore
</script>

<template>
  <v-app>
    <v-layout class="flex-wrap">
      <UiLayoutsHeader />
      <UiLayoutsNavigationDrawer />
      <v-main class="m-0">
        <div class="p-4">
          <ContainersBreadcrumbs />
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
