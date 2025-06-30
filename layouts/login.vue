<script setup lang="ts"></script>

<template>
  <NuxtLoadingIndicator />
  <v-app>
    <v-layout>
      <v-main>
        <slot />
      </v-main>
    </v-layout>
    <UiLayoutsFooter />
  </v-app>
</template>
