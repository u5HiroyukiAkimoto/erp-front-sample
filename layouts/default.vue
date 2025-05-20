<template>
  <v-app>
    <v-layout>
      <UiLayoutsHeader />
      <UiLayoutsNavigationDrawer />
      <v-main class="m-4">
        <slot />
        <UiLayoutsFooter class="mt-4" />
      </v-main>
    </v-layout>
  </v-app>
</template>
