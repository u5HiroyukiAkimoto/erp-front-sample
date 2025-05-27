<script setup lang="ts">
export type items = {
  title: string
  to: string
}
type Props = {
  items: items[]
  icon: string
}

const { items, icon } = defineProps<Props>()
</script>

<template>
  <div>
    <v-breadcrumbs :items="items" :icon="icon" divider=">">
      <template #prepend><v-icon color="primaryDark" /></template>
      <template #item="{ item, index }">
        <v-breadcrumbs-item
          class="text-sm"
          active-class="text-base font-bold"
          :disabled="index === items.length - 1 ? true : false"
          :to="item.to"
        >
          {{ item.title }}
        </v-breadcrumbs-item>
      </template>
    </v-breadcrumbs>
  </div>
</template>
