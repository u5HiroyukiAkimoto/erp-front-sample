<script setup lang="ts">
import { ROLE_TABLE_HEADERS } from '@/constants/roles/table'
import type { RoleTableItem } from '@/components/containers/roles/types/table'
type Props = {
  items: RoleTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="ROLE_TABLE_HEADERS"
    multi-sort
    density="compact"
    hover
    fixed-header
    hide-default-footer
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.creditDebit`]="{ item }">
      {{ item.creditDebit ? '◯' : '-' }}
    </template>
    <template #[`item.report`]="{ item }">
      {{ item.report ? '◯' : '-' }}
    </template>
    <template #[`item.inventory`]="{ item }">
      {{ item.inventory ? '◯' : '-' }}
    </template>
    <template #[`item.editOrder`]="{ item }">
      {{ item.editOrder ? '◯' : '-' }}
    </template>
    <template #[`item.transferOrder`]="{ item }">
      {{ item.transferOrder ? '◯' : '-' }}
    </template>
    <template #[`item.corporateMaster`]="{ item }">
      {{ item.corporateMaster ? '◯' : '-' }}
    </template>
    <template #[`item.departmentMaster`]="{ item }">
      {{ item.departmentMaster ? '◯' : '-' }}
    </template>
    <template #[`item.budget`]="{ item }">
      {{ item.budget ? '◯' : '-' }}
    </template>
    <template #[`item.construction`]="{ item }">
      {{ item.construction ? '◯' : '-' }}
    </template>
    <template #[`item.storage`]="{ item }">
      {{ item.storage ? '◯' : '-' }}
    </template>
    <template #[`item.systemAdmin`]="{ item }">
      {{ item.systemAdmin ? '◯' : '-' }}
    </template>

    <template #[`item.edit`]="{ item }">
      <!-- MEMO: ID = 1 はデフォルトの権限グループなので編集不可 -->
      <v-btn
        v-if="item.id !== 1"
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="`/administrators/roles/${item.id}/edit`"
      >
        <v-icon icon="mdi-pencil" class="mr-1" />
        編集
      </v-btn>
    </template>
  </v-data-table>
</template>
