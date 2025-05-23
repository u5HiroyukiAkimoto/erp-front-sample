<script setup lang="ts">
const title = '社内管理システム'
</script>

<template>
  <v-app-bar height="50" class="position-fixed pl-2 pr-2" color="white">
    <template #prepend>
      <NuxtLink to="/" class="flex items-center">
        <!-- <a class="d-flex align-center" href="/"> -->
        <div class="w-15 mr-3">
          <v-img
            :width="80"
            aspect-ratio="16/9"
            cover
            src="/assets/images/logo.svg"
          />
        </div>
        <v-app-bar-title class="text-subtitle-1">{{ title }}</v-app-bar-title>
        <!-- </a> -->
      </NuxtLink>
    </template>

    <template #append>
      <v-btn icon="mdi-cog" class="mr-3" />

      <p class="text-xs mr-7">
        <span class="mr-4">モバイル事業部&nbsp;部長</span
        ><span>山田&nbsp;太郎</span>
      </p>

      <v-btn color="primaryDark" variant="outlined" size="small"
        >ログアウト</v-btn
      >
    </template>
  </v-app-bar>
</template>
