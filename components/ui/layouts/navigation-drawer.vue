<script setup lang="ts">
import { MENU_ITEMS } from '@/constants/navigation'

const drawer = ref(true)
const rail = ref(true)
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    color="primary"
    class="position-fixed"
    :rail="rail"
    permanent
    @click.stop="rail = !rail"
  >
    <v-list>
      <v-list-item :class="{ 'flex justify-center': rail }">
        <span v-show="!rail" class="block pr-3 text-right text-sm text-nowrap"
          >メニューを閉じる</span
        >
        <template #append>
          <v-btn
            :icon="rail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
            color="primaryDark"
            variant="text"
            @click.stop="rail = !rail"
          >
            <v-icon size="large" color="primaryDark" />
          </v-btn>
        </template>
      </v-list-item>
    </v-list>

    <v-divider />

    <v-list class="pa-0" open-strategy="single" density="default" nav>
      <template v-for="menuItem in MENU_ITEMS" :key="menuItem.title">
        <v-list-item
          v-if="!menuItem.subLinks"
          class="mb-0"
          active-class="currentMenu"
          active-color="white"
          rounded="0"
          :title="menuItem.title"
          :prepend-icon="menuItem.icon"
          :to="menuItem.to"
          @click.stop
        >
          <template #prepend>
            <v-icon color="primaryDark" class="ml-1 opacity-100" />
          </template>
        </v-list-item>
        <v-list-group v-else :value="menuItem.title">
          <template #activator="{ props }">
            <v-list-item
              class="mb-0"
              active-class="openSubMenu"
              active-color="primaryDark"
              rounded="0"
              v-bind="props"
              :title="menuItem.title"
              :prepend-icon="menuItem.icon"
              @click.stop
            >
              <template #prepend>
                <v-icon color="primaryDark" class="ml-1 opacity-100" />
              </template>
            </v-list-item>
          </template>
          <template v-for="subLink in menuItem.subLinks" :key="subLink.title">
            <v-list-item
              class="mb-0"
              active-color="primaryDark"
              rounded="0"
              :title="subLink.title"
              :to="subLink.to"
              @click.stop
            />
          </template>
        </v-list-group>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
:deep(.v-list-item__overlay) {
  @apply bg-primary-dark;
}
:deep(.currentMenu) {
  @apply bg-primary-dark opacity-100;
}
:deep(.currentMenu .v-list-item__overlay) {
  @apply bg-white opacity-0;
}
:deep(.currentMenu .v-icon::before) {
  @apply text-white;
}
:deep(.v-list-group__items) {
  @apply bg-primary-light;
}
</style>
