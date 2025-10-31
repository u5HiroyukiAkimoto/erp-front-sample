<script setup lang="ts">
import { AMOUNT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportAmountData } from '@/stores/download-reports/types'
type Props = {
  items: DownloadReportAmountData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle, formatAmount, formatDate } =
  useTableFormatters()
// 合計計算関数
const calcSum = (
  list: DownloadReportAmountData[],
  key: keyof DownloadReportAmountData
) => list.reduce((sum, i) => sum + ((i[key] as number) || 0), 0)

const groupedItems = computed(() => {
  const map = new Map<string, DownloadReportAmountData[]>()
  for (const item of items) {
    if (!map.has(item.category)) map.set(item.category, [])
    map.get(item.category)!.push(item)
  }
  return map
})
</script>

<template>
  <v-data-table
    :items="groupedItems.get('外注')"
    :loading
    :headers="AMOUNT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader
        type="table-row@8"
        class="border-t border-b border-r border-gray-400"
      />
    </template>

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>
    <template #[`item.isMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.isMutualAid) }}
    </template>
    <template #[`item.category`]="{ item }">
      {{ formatTextOrDash(item.category) }}
    </template>
    <template #[`item.payee`]="{ item }">
      {{ formatTextOrDash(item.payee) }}
    </template>
    <template #[`item.billingAmountTaxIncluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxIncluded) }}
    </template>
    <template #[`item.billingAmountTaxExcluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxExcluded) }}
    </template>
    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>
    <template #[`item.remarks`]="{ item }">
      {{ formatTextOrDash(item.remarks) }}
    </template>
    <template #tfoot>
      <tr class="border-t border-b border-gray-400">
        <td colspan="4" class="text-right pr-4 border-r border-gray-300">
          外注費 合計
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('外注') || [],
                  'billingAmountTaxIncluded'
                )
              )
            )
          }}
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('外注') || [],
                  'billingAmountTaxExcluded'
                )
              )
            )
          }}
        </td>
        <td colspan="2" />
      </tr>
    </template>
  </v-data-table>
  <v-data-table
    :items="groupedItems.get('材料')"
    :loading
    :headers="AMOUNT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader
        type="table-row@8"
        class="border-t border-b border-r border-gray-400"
      />
    </template>

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>
    <template #[`item.isMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.isMutualAid) }}
    </template>
    <template #[`item.category`]="{ item }">
      {{ formatTextOrDash(item.category) }}
    </template>
    <template #[`item.payee`]="{ item }">
      {{ formatTextOrDash(item.payee) }}
    </template>
    <template #[`item.billingAmountTaxIncluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxIncluded) }}
    </template>
    <template #[`item.billingAmountTaxExcluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxExcluded) }}
    </template>
    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>
    <template #[`item.remarks`]="{ item }">
      {{ formatTextOrDash(item.remarks) }}
    </template>
    <template #tfoot>
      <tr class="border-t border-b border-gray-400">
        <td colspan="4" class="text-right pr-4 border-r border-gray-300">
          材料費 合計
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('材料') || [],
                  'billingAmountTaxIncluded'
                )
              )
            )
          }}
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('材料') || [],
                  'billingAmountTaxExcluded'
                )
              )
            )
          }}
        </td>
        <td colspan="2" />
      </tr>
    </template>
  </v-data-table>
  <v-data-table
    :items="groupedItems.get('立替')"
    :loading
    :headers="AMOUNT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader
        type="table-row@8"
        class="border-t border-b border-r border-gray-400"
      />
    </template>

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>
    <template #[`item.isMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.isMutualAid) }}
    </template>
    <template #[`item.category`]="{ item }">
      {{ formatTextOrDash(item.category) }}
    </template>
    <template #[`item.payee`]="{ item }">
      {{ formatTextOrDash(item.payee) }}
    </template>
    <template #[`item.billingAmountTaxIncluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxIncluded) }}
    </template>
    <template #[`item.billingAmountTaxExcluded`]="{ item }">
      {{ formatAmount(item.billingAmountTaxExcluded) }}
    </template>
    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>
    <template #[`item.remarks`]="{ item }">
      {{ formatTextOrDash(item.remarks) }}
    </template>
    <template #tfoot>
      <tr class="border-t border-b border-gray-400">
        <td colspan="4" class="text-right pr-4 border-r border-gray-300">
          立替金 合計
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('立替') || [],
                  'billingAmountTaxIncluded'
                )
              )
            )
          }}
        </td>
        <td class="text-right pr-4 border-r border-gray-300">
          {{
            formatAmount(
              Math.floor(
                calcSum(
                  groupedItems.get('立替') || [],
                  'billingAmountTaxExcluded'
                )
              )
            )
          }}
        </td>
        <td colspan="2" />
      </tr>
    </template>
  </v-data-table>
  <div class="grid grid-cols-3 gap-4 mt-10">
    <!-- 科目別集計 -->

    <v-simple-table class="text-sm border border-gray-400 bg-white">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-[160px]">
            科目別集計
          </th>
          <th class="px-2 py-1 text-center w-[300px]">合計額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="[category, list] in groupedItems"
          :key="category"
          class="border-b border-gray-300"
        >
          <td class="border-r border-gray-300 px-2 py-1 text-left">
            {{ category }}
          </td>
          <td class="px-2 py-1 text-right">
            {{
              Math.floor(
                calcSum(list, 'billingAmountTaxExcluded')
              ).toLocaleString()
            }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{
              Math.floor(
                Array.from(groupedItems.values())
                  .flat()
                  .reduce((s, i) => s + (i.billingAmountTaxExcluded || 0), 0)
              ).toLocaleString()
            }}
          </td>
        </tr>
      </tbody>
    </v-simple-table>

    <!-- SB分類 -->
    <v-simple-table class="text-sm border border-gray-400 bg-white">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-16">
            分類
          </th>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-[140px]">
            区分
          </th>
          <th class="px-2 py-1 text-center w-[310px]">金額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in ['外注費', '材料費', '立替金']" :key="row">
          <td
            v-if="row === '外注費'"
            class="border-r border-gray-300 text-center"
            rowspan="4"
          >
            SB
          </td>
          <td class="border-r border-gray-300 text-left px-2 py-1">
            {{ row }}
          </td>
          <td class="text-right px-2 py-1">999,999,999</td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 text-right">合計</td>
          <td class="text-right px-2 py-1">999,999,999</td>
        </tr>
      </tbody>
    </v-simple-table>

    <!-- SB以外分類 -->
    <v-simple-table class="text-sm border border-gray-400">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-16">
            分類
          </th>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-[140px]">
            区分
          </th>
          <th class="px-2 py-1 text-center w-[310px]">金額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in ['外注費', '材料費', '立替金']" :key="row">
          <td
            v-if="row === '外注費'"
            class="border-r border-gray-300 text-center"
            rowspan="4"
          >
            SB以外
          </td>
          <td class="border-r border-gray-300 text-left px-2 py-1">
            {{ row }}
          </td>
          <td class="text-right px-2 py-1">999,999,999</td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 text-right">合計</td>
          <td class="text-right px-2 py-1">999,999,999</td>
        </tr>
      </tbody>
    </v-simple-table>
  </div>
</template>
