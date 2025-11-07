<script setup lang="ts">
import { AMOUNT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { ReportAmountData } from '@/stores/download-reports/types'
import { initialReportAmountData } from '~/stores/download-reports/debit/amount'

type Props = {
  loading: boolean
  noEditable?: boolean
}

const formData = defineModel<ReportAmountData>({
  default: {
    ...initialReportAmountData,
  },
})

const { loading, noEditable } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle, formatAmount, formatDate } =
  useTableFormatters()
</script>

<template>
  <div class="mb-4">
    <v-data-table
      :items="formData.outsourcing.details"
      :loading="loading"
      :headers="AMOUNT_TABLE_HEADERS"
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

      <!-- 項番 -->
      <template #[`item.no`]="{ item }">
        {{ formatTextOrDash(item.no) }}
      </template>

      <!-- 部門名 -->
      <template #[`item.departmentName`]="{ item }">
        {{ formatTextOrDash(item.departmentName) }}
      </template>

      <!-- 相互扶助 -->
      <template #[`item.hasMutualAid`]="{ item }">
        {{ formatBooleanCircle(item.hasMutualAid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.categoryName`]="{ item }">
        {{ formatTextOrDash(item.categoryName) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplierName`]="{ item }">
        {{ formatTextOrDash(item.supplierName) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amountWithTax`]="{ item }">
        <v-number-input
          v-if="!noEditable"
          v-model.number="item.amountWithTax"
          type="number"
          variant="outlined"
          density="compact"
          control-variant="hidden"
          color="primaryDark"
          bg-color="white"
          hide-details
          class="text-right"
        />
        <template v-else>{{ formatAmount(item.amountWithTax) }}</template>
      </template>

      <!-- 税別 -->
      <template #[`item.amountPreTax`]="{ item }">
        {{ formatAmount(item.amountPreTax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expectedDebitDate`]="{ item }">
        {{ formatDate(item.expectedDebitDate) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-if="!noEditable"
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
        <template v-else>{{ item.remarks }}</template>
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="5"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.outsourcing.summary.amountWithTax) }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.outsourcing.summary.amountPreTax) }}
          </td>

          <td colspan="2" class="border-r border-gray-300" />
        </tr>
      </template>
    </v-data-table>
  </div>

  <div class="mb-4">
    <v-data-table
      :items="formData.materials.details"
      :loading="loading"
      :headers="AMOUNT_TABLE_HEADERS"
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

      <!-- 項番 -->
      <template #[`item.no`]="{ item }">
        {{ formatTextOrDash(item.no) }}
      </template>

      <!-- 部門名 -->
      <template #[`item.departmentName`]="{ item }">
        {{ formatTextOrDash(item.departmentName) }}
      </template>

      <!-- 相互扶助 -->
      <template #[`item.hasMutualAid`]="{ item }">
        {{ formatBooleanCircle(item.hasMutualAid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.categoryName`]="{ item }">
        {{ formatTextOrDash(item.categoryName) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplierName`]="{ item }">
        {{ formatTextOrDash(item.supplierName) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amountWithTax`]="{ item }">
        <v-number-input
          v-if="!noEditable"
          v-model.number="item.amountWithTax"
          type="number"
          variant="outlined"
          density="compact"
          control-variant="hidden"
          color="primaryDark"
          bg-color="white"
          hide-details
          class="text-right"
        />
        <template v-else>{{ formatAmount(item.amountWithTax) }}</template>
      </template>

      <!-- 税別 -->
      <template #[`item.amountPreTax`]="{ item }">
        {{ formatAmount(item.amountPreTax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expectedDebitDate`]="{ item }">
        {{ formatDate(item.expectedDebitDate) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-if="!noEditable"
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
        <template v-else>{{ item.remarks }}</template>
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="5"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.materials.summary.amountWithTax) }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.materials.summary.amountPreTax) }}
          </td>

          <td colspan="2" class="border-r border-gray-300" />
        </tr>
      </template>
    </v-data-table>
  </div>

  <div class="mb-4">
    <v-data-table
      :items="formData.advance.details"
      :loading="loading"
      :headers="AMOUNT_TABLE_HEADERS"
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

      <!-- 項番 -->
      <template #[`item.no`]="{ item }">
        {{ formatTextOrDash(item.no) }}
      </template>

      <!-- 部門名 -->
      <template #[`item.departmentName`]="{ item }">
        {{ formatTextOrDash(item.departmentName) }}
      </template>

      <!-- 相互扶助 -->
      <template #[`item.hasMutualAid`]="{ item }">
        {{ formatBooleanCircle(item.hasMutualAid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.categoryName`]="{ item }">
        {{ formatTextOrDash(item.categoryName) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplierName`]="{ item }">
        {{ formatTextOrDash(item.supplierName) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amountWithTax`]="{ item }">
        <v-number-input
          v-if="!noEditable"
          v-model.number="item.amountWithTax"
          type="number"
          variant="outlined"
          density="compact"
          control-variant="hidden"
          color="primaryDark"
          bg-color="white"
          hide-details
          class="text-right"
        />
        <template v-else>{{ formatAmount(item.amountWithTax) }}</template>
      </template>

      <!-- 税別 -->
      <template #[`item.amountPreTax`]="{ item }">
        {{ formatAmount(item.amountPreTax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expectedDebitDate`]="{ item }">
        {{ formatDate(item.expectedDebitDate) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-if="!noEditable"
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
        <template v-else>{{ item.remarks }}</template>
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="5"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.advance.summary.amountWithTax) }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formatAmount(formData.advance.summary.amountPreTax) }}
          </td>

          <td colspan="2" class="border-r border-gray-300" />
        </tr>
      </template>
    </v-data-table>
  </div>

  <div class="flex gap-4">
    <v-simple-table class="text-sm border border-gray-400">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center">
            科目別集計
          </th>
          <th class="px-2 py-1 text-center">合計額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">外注</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.amountOfOutsourcing) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.amountOfMaterials) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.amountOfAdvance) }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.amount) }}
          </td>
        </tr>
      </tbody>
    </v-simple-table>

    <v-simple-table class="text-sm border border-gray-400">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-16">
            分類
          </th>
          <th class="border-r border-gray-300 px-2 py-1 text-center">区分</th>
          <th class="px-2 py-1 text-center">金額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 text-center" rowspan="4">SB</td>
          <td class="border-r border-gray-300 text-left px-2 py-1">外注費</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.sbAmountOfOutsourcing) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料費</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.sbAmountOfMaterials) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替金</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.sbAmountOfAdvance) }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.sbAmount) }}
          </td>
        </tr>
      </tbody>
    </v-simple-table>

    <v-simple-table class="text-sm border border-gray-400">
      <thead class="bg-blue-100 border-b border-gray-300">
        <tr>
          <th class="border-r border-gray-300 px-2 py-1 text-center w-16">
            分類
          </th>
          <th class="border-r border-gray-300 px-2 py-1 text-center">区分</th>
          <th class="px-2 py-1 text-center">金額（税抜）</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 text-center" rowspan="4">
            SB以外
          </td>
          <td class="border-r border-gray-300 text-left px-2 py-1">外注費</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.notSbAmountOfOutsourcing) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料費</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.notSbAmountOfMaterials) }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替金</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.notSbAmountOfAdvance) }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formatAmount(formData.summary.notSbAmount) }}
          </td>
        </tr>
      </tbody>
    </v-simple-table>
  </div>
</template>

<style scoped></style>
