<script setup lang="ts">
type Props = {
  items: Array<{ id: number; name: string }>
  loading: boolean
}

defineProps<Props>()
</script>

<template>
  <v-data-table
    :items="items"
    :loading="loading"
    item-value="id"
    class="elevation-1"
  >
    <template #[`item.name`]="{ item }">
      {{ item.name }}
    </template>
  </v-data-table>
</template>
