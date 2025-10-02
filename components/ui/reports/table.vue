<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { REPORTS_TABLE_HEADERS } from '~/constants/reports/table'
import type { ReportsData } from '~/components/containers/reports/types/index'

type Props = {
  items: ReportsData[]
  perPage: number
  loading: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const headers = REPORTS_TABLE_HEADERS

type Emit = {
  click: [item: ReportsData]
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

const selected = defineModel<ReportsData['id'][]>()

// 完了/未成の混在選択を検知
const selectedReports = computed(() =>
  (selected?.value ?? []).length === 0
    ? []
    : items.filter((i) => (selected?.value ?? []).includes(i.id))
)
const hasMixedSelected = computed(() => {
  if (selectedReports.value.length === 0) return false
  const first = selectedReports.value[0].isDone
  return !selectedReports.value.every((r) => r.isDone === first)
})

// 仕掛レコードは選択不可
const { isReportSelectable } = useReportsJudgement()
</script>

<template>
  <v-data-table
    v-model="selected"
    item-value="id"
    :items
    :loading
    :headers
    :items-per-page="perPage"
    class="max-h-[650px]"
    :item-selectable="isReportSelectable"
    show-select
    @click:row="onClickSelect"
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
      <div class="text-right">{{ item.salesAmount.toLocaleString() }}</div>
    </template>

    <template #[`item.outsourcingCost`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingCost.toLocaleString() }}
      </div>
    </template>

    <template #[`item.outsourcingCumulative`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingCumulative.toLocaleString() }}
      </div>
    </template>

    <template #[`item.outsourcingUnpaid`]="{ item }">
      <div class="text-right">
        {{ item.outsourcingUnpaid.toLocaleString() }}
      </div>
    </template>

    <template #[`item.materialCost`]="{ item }">
      <div class="text-right">{{ item.materialCost.toLocaleString() }}</div>
    </template>

    <template #[`item.materialCumulative`]="{ item }">
      <div class="text-right">
        {{ item.materialCumulative.toLocaleString() }}
      </div>
    </template>

    <template #[`item.materialUnpaid`]="{ item }">
      <div class="text-right">{{ item.materialUnpaid.toLocaleString() }}</div>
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
            'text-disabled': !isReportSelectable(item),
          }"
        >
          {{ item.orderCode }}
        </span>
      </div>
    </template>

    <template #[`item.profitMargin`]="{ item }">
      <div class="text-right">{{ item.profitMargin.toLocaleString() }}</div>
    </template>

    <template #[`item.scheduledInspectionDate`]="{ item }">
      <div class="text-right">
        {{
          item.scheduledInspectionDate
            ? $dayjs(item.scheduledInspectionDate).format('YYYY/MM/DD')
            : '-'
        }}
      </div>
    </template>
  </v-data-table>

  <!-- 仕掛レコード選択不可の注意 -->
  <v-alert
    class="mt-3"
    type="info"
    variant="tonal"
    density="compact"
    border="start"
    text="仕掛レコードは選択できません"
  />

  <template v-if="hasMixedSelected">
    <v-alert
      class="mt-3"
      type="warning"
      variant="tonal"
      density="compact"
      border="start"
      text="選択中のレコードに完成と未成が混在しています。どちらか一方のみ選択してください。"
    />
  </template>
</template>
