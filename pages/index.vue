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

const breadcrumbs = [
  {
    title: 'Dashboard',
    to: 'breadcrumbs_dashboard',
  },
  {
    title: 'Link 1',
    to: 'breadcrumbs_link_1',
  },
  {
    title: 'Link 2',
    to: '/',
  },
]
</script>

<template>
  <ContainersBreadcrumbs :items="breadcrumbs" icon="mdi-heart" />

  <div class="mt-10">
    <font-awesome-icon :icon="['fas', 'user-secret']" />
    <!-- dayjsのテストコード -->
    <div>test dayjs: {{ $dayjs('2025-02-12').format('YYYY-MM-DD') }}</div>

    <v-btn> test Button </v-btn>s

    <!-- piniaテストコード -->
    <div class="m-10 text-gray-600">pinia test: {{ doubleValue }}</div>
  </div>
</template>
