<script lang="ts" setup>
interface breakdownTotals {
  cost: number
  cumulative: number
}

interface Props {
  salesTotal?: number
  outsourcingTotal?: breakdownTotals
  materialTotal?: breakdownTotals
}

const props = withDefaults(defineProps<Props>(), {
  salesTotal: 0,
  outsourcingTotal: () => ({
    cost: 0,
    cumulative: 0,
  }),
  materialTotal: () => ({
    cost: 0,
    cumulative: 0,
  }),
})

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
  }).format(value)
}
</script>

<template>
  <v-card elevation="1">
    <v-card-title class="text-h6 bg-blue-grey-lighten-5">
      <v-icon
        start
        icon="mdi-calculator-variant-outline"
        color="blue-grey-darken-1"
      />
      完成未成集計
    </v-card-title>
    <v-divider />
    <v-list dense class="py-4">
      <v-list-item
        v-if="
          props.salesTotal === 0 &&
          props.outsourcingTotal.cost === 0 &&
          props.outsourcingTotal.cumulative === 0 &&
          props.materialTotal.cost === 0 &&
          props.materialTotal.cumulative === 0
        "
      >
        <v-list-item-title class="text-center text-grey pa-4">
          <v-icon start icon="mdi-information-outline" class="mr-1" />
          表示する集計結果がありません。
        </v-list-item-title>
      </v-list-item>

      <template v-else>
        <v-list-item>
          <template #prepend>
            <v-icon color="success" class="mr-2">mdi-piggy-bank</v-icon>
          </template>
          <v-list-item-title class="font-weight-bold text-success"
            >売上総額</v-list-item-title
          >
          <v-list-item-subtitle>
            {{ formatCurrency(props.salesTotal) }}
          </v-list-item-subtitle>
        </v-list-item>

        <v-list-item>
          <template #prepend>
            <v-icon color="error" class="mr-2">mdi-account-cash</v-icon>
          </template>
          <v-list-item-title class="font-weight-bold text-error"
            >外注費支払額</v-list-item-title
          >
          <v-list-item-subtitle>
            当月発生: {{ formatCurrency(props.outsourcingTotal.cost) }} / 累計:
            {{ formatCurrency(props.outsourcingTotal.cumulative) }}
          </v-list-item-subtitle>
        </v-list-item>

        <v-list-item>
          <template #prepend>
            <v-icon color="error" class="mr-2">mdi-hammer-screwdriver</v-icon>
          </template>
          <v-list-item-title class="font-weight-bold text-error"
            >材料費支払額</v-list-item-title
          >
          <v-list-item-subtitle>
            当月発生: {{ formatCurrency(props.materialTotal.cost) }} / 累計:
            {{ formatCurrency(props.materialTotal.cumulative) }}
          </v-list-item-subtitle>
        </v-list-item>
      </template>
    </v-list>
  </v-card>
</template>
