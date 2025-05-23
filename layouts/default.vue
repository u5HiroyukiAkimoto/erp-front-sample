<template>
  <v-app>
    <v-layout class="flex-wrap">
      <UiLayoutsHeader />
      <UiLayoutsNavigationDrawer />
      <v-main class="m-0" height="1000">
        <div class="p-4">
          <slot />
        </div>
        <UiLayoutsFooter />
      </v-main>
    </v-layout>
  </v-app>
</template>
