<script setup lang="ts">
import { useCounterStore } from '@/stores/test'

const { $dayjs } = useNuxtApp()

const counterStore = useCounterStore()
const { increment } = counterStore
const { doubleCount } = storeToRefs(counterStore)

onMounted(() => {
  increment()
})

const doubleValue = computed(() => doubleCount)

const items = [
  {
    text: 'Dashboard',
    disabled: false,
    href: 'breadcrumbs_dashboard',
  },
  {
    text: 'Link 1',
    disabled: false,
    href: 'breadcrumbs_link_1',
  },
  {
    text: 'Link 2',
    disabled: true,
    href: 'breadcrumbs_link_2',
  },
]
</script>

<template>
  <div>
    <v-breadcrumbs :items="items">
      <template v-slot:item="{ item }">
        <v-breadcrumbs-item :href="item.href" :disabled="item.disabled">
          {{ item.text.toUpperCase() }}
        </v-breadcrumbs-item>
      </template>
    </v-breadcrumbs>
  </div>
</template>
