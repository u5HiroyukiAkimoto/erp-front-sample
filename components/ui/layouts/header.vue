<script setup lang="ts">
const icon = 'mdi-home-city'
const title = 'Home'
</script>

<template>
  <v-app-bar color="primary">
    <template #prepend>
      <v-icon aria-hidden="false"> {{ icon }} </v-icon>
    </template>
    <template #title>
      <v-app-bar-title>{{ title }}</v-app-bar-title>
    </template>
  </v-app-bar>
</template>
