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
  </v-app>
</template>
