<template>
  <v-app>
    <v-layout>
      <UiLayoutsHeader />
      <UiLayoutsNavigationDrawer />
      <v-main class="m-4">
        <slot />
      </v-main>
      <UiLayoutsFooter />
    </v-layout>
  </v-app>
</template>
