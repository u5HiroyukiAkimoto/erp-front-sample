<script setup lang="ts">
const icon = 'mdi-home-city'
const title = '社内管理システム'
</script>

<template>
    <v-app-bar height="50" class="position-fixed pl-2 pr-2">
      <template #prepend #title>
        <a class="d-flex align-center" href="/">
          <div class="w-15 mr-3">
            <v-img
            :width="80"
            aspect-ratio="16/9"
            cover
            src="/assets/images/logo.svg"
            ></v-img>
          </div>
          <v-app-bar-title class="text-subtitle-1">{{ title }}</v-app-bar-title>
        </a>
      </template>

      <template v-slot:append>
        <v-btn icon="mdi-heart" class="mr-3"></v-btn>

        <p class="text-xs mr-3">モバイル事業部　部長　　山田　太郎</p>

        <v-btn color="primaryDark" variant="outlined" size="small">ログアウト</v-btn>
      </template>
    </v-app-bar>
</template>