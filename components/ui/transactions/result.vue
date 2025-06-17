<script lang="ts" setup>
import type { Tabs } from '@/components/containers/transactions/types/search'

interface TransactionTotals {
  preTax: number
  withTax: number
}

interface Props {
  searchResultType?: Tabs
  creditTotal?: TransactionTotals
  debitTotal?: TransactionTotals
}

const props = withDefaults(defineProps<Props>(), {
  searchResultType: 'all',
  creditTotal: () => ({ preTax: 110000, withTax: 121000 }), // ダミーデータ
  debitTotal: () => ({ preTax: 55000, withTax: 60500 }), // ダミーデータ
})

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
  }).format(value)
}
</script>

<template>
  <v-card elevation="2" rounded="lg">
    <v-card-title class="text-h6 bg-blue-grey-lighten-5">
      <v-icon
        start
        icon="mdi-calculator-variant-outline"
        color="blue-grey-darken-1"
      />
      検索結果サマリー
    </v-card-title>
    <v-divider />
    <v-list dense class="py-0">
      <template
        v-if="
          props.searchResultType === 'credits' ||
          props.searchResultType === 'all'
        "
      >
        <v-list-item>
          <template #prepend>
            <v-icon color="success" class="mr-3"
              >mdi-arrow-bottom-left-thick</v-icon
            >
          </template>
          <v-list-item-title class="font-weight-bold text-success"
            >入金総額</v-list-item-title
          >
          <v-list-item-subtitle>
            税抜: {{ formatCurrency(props.creditTotal.preTax) }} / 税込:
            {{ formatCurrency(props.creditTotal.withTax) }}
          </v-list-item-subtitle>
        </v-list-item>
      </template>

      <template
        v-if="
          props.searchResultType === 'debits' || props.searchResultType === 'all'
        "
      >
        <v-divider
          v-if="props.searchResultType === 'all' && props.creditTotal"
          class="my-1"
        />
        <v-list-item>
          <template #prepend>
            <v-icon color="error" class="mr-3"
              >mdi-arrow-top-right-thick</v-icon
            >
          </template>
          <v-list-item-title class="font-weight-bold text-error"
            >支払総額</v-list-item-title
          >
          <v-list-item-subtitle>
            税抜: {{ formatCurrency(props.debitTotal.preTax) }} / 税込:
            {{ formatCurrency(props.debitTotal.withTax) }}
          </v-list-item-subtitle>
        </v-list-item>
      </template>

      <v-list-item
        v-if="
          (!props.creditTotal && props.searchResultType === 'credits') ||
          (!props.debitTotal && props.searchResultType === 'debits') ||
          (!props.creditTotal &&
            !props.debitTotal &&
            props.searchResultType === 'all')
        "
      >
        <v-list-item-title class="text-center text-grey pa-4">
          <v-icon start icon="mdi-information-outline" class="mr-1" />
          表示する集計結果がありません。
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-card>
</template>
