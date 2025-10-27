<script setup lang="ts">
import { SUPPLIER_TABLE_HEADERS } from '@/constants/suppliers/table'
import type { SupplierData } from '@/stores/suppliers/types'
type Props = {
  items: SupplierData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const { formatAccountType, formatSupplierType } = useTableSupplierFormatters()
const { formatTextOrDash, formatBooleanCircle } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="SUPPLIER_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.code`]="{ item }">
      {{ formatTextOrDash(item.code) }}
    </template>
    <template #[`item.name`]="{ item }">
      {{ formatTextOrDash(item.name) }}
    </template>
    <template #[`item.supplierTypeId`]="{ item }">
      {{ formatSupplierType(item.supplierTypeId) }}
    </template>
    <template #[`item.jdlRegisteredName`]="{ item }">
      {{ formatTextOrDash(item.jdlRegisteredName) }}
    </template>
    <template #[`item.bankName`]="{ item }">
      {{ formatTextOrDash(item.bankName) }}
    </template>
    <template #[`item.bankCode`]="{ item }">
      {{ formatTextOrDash(item.bankCode) }}
    </template>
    <template #[`item.branchName`]="{ item }">
      {{ formatTextOrDash(item.branchName) }}
    </template>
    <template #[`item.branchCode`]="{ item }">
      {{ formatTextOrDash(item.branchCode) }}
    </template>
    <template #[`item.accountType`]="{ item }">
      {{ formatAccountType(item.accountType) }}
    </template>
    <template #[`item.accountNumber`]="{ item }">
      {{ formatTextOrDash(item.accountNumber) }}
    </template>
    <template #[`item.accountHolderKana`]="{ item }">
      {{ formatTextOrDash(item.accountHolderKana) }}
    </template>
    <template #[`item.phoneNumber`]="{ item }">
      {{ formatTextOrDash(item.phoneNumber) }}
    </template>
    <template #[`item.address`]="{ item }">
      {{ formatTextOrDash(item.address) }}
    </template>
    <template #[`item.qualifiedBusinessNumber`]="{ item }">
      {{ formatTextOrDash(item.qualifiedBusinessNumber) }}
    </template>
    <template #[`item.monthlyDebitDay`]="{ item }">
      {{ formatTextOrDash(item.monthlyDebitDay) }}日
    </template>
    <template #[`item.hasMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.hasMutualAid) }}
    </template>
    <template #[`item.remarks`]="{ item }">
      {{ formatTextOrDash(item.remarks) }}
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/suppliers/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
