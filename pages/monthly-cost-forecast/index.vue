<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '当月原価予測',
      to: '/monthly-cost-forecast',
    },
  ],
})
const fetching = ref(false)
</script>

<template>
  <UiLoading :is-fetching="fetching" />
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          仕掛工事高及び完成工事原価連絡表
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersMonthlyCostForecastSearch v-model="fetching" />
      </div>

      <div class="flex justify-between gap-10">
        <ContainersMonthlyCostForecastForm v-model="fetching" />
      </div>
    </v-card-item>
  </v-card>
</template>
