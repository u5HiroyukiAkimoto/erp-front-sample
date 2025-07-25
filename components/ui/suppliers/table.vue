<script setup lang="ts">
import { SUPPLIER_TABLE_HEADERS } from '@/constants/suppliers/table'
import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'
type Props = {
  items: SuppliersTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const { formatAccountType, formatIsInMutualAid } = useTableSupplierFormatters()
const { formatTextOrDash } = useTableFormatters()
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
    <template #[`item.jdlName`]="{ item }">
      {{ formatTextOrDash(item.jdlName) }}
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
    <template #[`item.qualifiedBusinessCode`]="{ item }">
      {{ formatTextOrDash(item.qualifiedBusinessCode) }}
    </template>
    <template #[`item.monthlyPaymentDueDate`]="{ item }">
      {{ formatTextOrDash(item.monthlyPaymentDueDate) }}
    </template>
    <template #[`item.isInMutualAid`]="{ item }">
      {{ formatIsInMutualAid(item.isInMutualAid) }}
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
