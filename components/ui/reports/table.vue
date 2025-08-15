<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { REPORTS_TABLE_HEADERS } from '~/constants/reports/table'
import type { ReportsData } from '~/components/containers/reports/types/index'

type Props = {
  items: ReportsData[]
  perPage: number
  loading: boolean
  selectedList: number[]
}

const { items, perPage, loading, selectedList } = defineProps<Props>()

const headers = REPORTS_TABLE_HEADERS

type Emit = {
  click: [item: ReportsData]
  'update:selected-list': [selectedList: number[]]
}
const emit = defineEmits<Emit>()

const onClickSelect = (e: Event, row: { item: ReportsData }) => {
  emit('click', row.item)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}

const selecteds = ref<number[]>(selectedList)

watch(
  () => selectedList,
  (newVal) => {
    selecteds.value = [...newVal]
  }
)

const onSelectChange = () => {
  emit('update:selected-list', selecteds.value)
}
</script>

<template>
  <v-data-table
    v-model="selecteds"
    item-value="id"
    :items
    :loading
    :headers
    :items-per-page="perPage"
    class="max-h-[650px]"
    item-selectable
    show-select
    @click:row="onClickSelect"
    @update:model-value="onSelectChange"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>
    <template #top="{ page, itemsPerPage }">
      <v-data-table-footer
        :items-per-page-options="PER_PAGE_OPTIONS"
        items-per-page-text="表示件数"
        :page-text="pageText(page, itemsPerPage)"
        :items-per-page="itemsPerPage"
        :items-length="items.length"
      />
    </template>

    <template #[`item.isDone`]="{ item }">
      <v-chip
        :color="item.isDone ? 'success' : 'error'"
        size="small"
        class="text-capitalize"
      >
        {{ item.isDone ? '完成' : '未成' }}
      </v-chip>
    </template>

    <template #[`item.salesAmount`]="{ item }">
      <div class="text-right">{{ item.salesAmount.toLocaleString() }}円</div>
    </template>

    <template #[`item.outsourcingCost`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingCost.toLocaleString() }}円
      </div>
    </template>

    <template #[`item.outsourcingCumulative`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingCumulative.toLocaleString() }}円
      </div>
    </template>

    <template #[`item.outsourcingUnpaid`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingUnpaid.toLocaleString() }}円
      </div>
    </template>

    <template #[`item.materialCost`]="{ item }">
      <div class="text-right">{{ item.materialCost.toLocaleString() }}円</div>
    </template>

    <template #[`item.materialCumulative`]="{ item }">
      <div class="text-right">
        {{ item.materialCumulative.toLocaleString() }}円
      </div>
    </template>

    <template #[`item.materialUnpaid`]="{ item }">
      <div class="text-right">{{ item.materialUnpaid.toLocaleString() }}円</div>
    </template>

    <template #[`item.orderCode`]="{ item }">
      <div class="d-flex align-center">
        <v-icon
          v-if="item.outsourcingUnpaid > 0 || item.materialUnpaid > 0"
          icon="mdi-alert-circle"
          color="warning"
          size="small"
          class="mr-1"
        />
        <span
          :class="{
            'text-warning font-weight-bold':
              item.outsourcingUnpaid > 0 || item.materialUnpaid > 0,
          }"
        >
          {{ item.orderCode }}
        </span>
      </div>
    </template>

    <template #[`item.profitMargin`]="{ item }">
      <div class="text-right">{{ item.profitMargin.toLocaleString() }}円</div>
    </template>
  </v-data-table>
</template>
