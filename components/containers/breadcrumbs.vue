<script setup lang="ts">
export type items = {
  title: string
  to: string
}

const route = useRoute()
const breadcrumbsData = computed((): items[] | undefined => {
  return route.meta.breadcrumbs as items[] | undefined
})
const pageIcon = computed((): string | undefined => {
  return route.meta.pageIcon as string | undefined
})
</script>

<template>
  <div>
    <template v-if="breadcrumbsData">
      <v-breadcrumbs
        :items="breadcrumbsData"
        :icon="pageIcon ? pageIcon : 'mdi-apps'"
        divider=">"
      >
        <template #prepend><v-icon color="primaryDark" /></template>
        <template #item="{ item, index }">
          <v-breadcrumbs-item
            class="text-sm"
            active-class="text-base font-bold"
            :disabled="index === breadcrumbsData.length - 1 ? true : false"
            :to="item.to"
          >
            {{ item.title }}
          </v-breadcrumbs-item>
        </template>
      </v-breadcrumbs>
    </template>
  </div>
</template>
