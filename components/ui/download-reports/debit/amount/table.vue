<script setup lang="ts">
import { AMOUNT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportAmountData } from '@/stores/download-reports/types'

type Props = {
  loading: boolean
}

const formData = defineModel<DownloadReportAmountData>({
  default: {
    created_at: '',
    outsourcing: {
      summary: {
        amount_pre_tax: 0,
        amount_with_tax: 0,
      },
      details: [
        {
          id: 0,
          no: 0,
          has_mutual_aid: true,
          category_id: 0,
          category_name: '',
          supplier_id: 0,
          supplier_code: 0,
          supplier_name: '',
          amount_pre_tax: 0,
          amount_with_tax: 0,
          expected_debit_date: '',
          remarks: '',
        },
      ],
    },
    materials: {
      summary: {
        amount_pre_tax: 0,
        amount_with_tax: 0,
      },
      details: [
        {
          id: 0,
          no: 0,
          has_mutual_aid: true,
          category_id: 0,
          category_name: '',
          supplier_id: 0,
          supplier_code: 0,
          supplier_name: '',
          amount_pre_tax: 0,
          amount_with_tax: 0,
          expected_debit_date: '',
          remarks: '',
        },
      ],
    },
    advance: {
      summary: {
        amount_pre_tax: 0,
        amount_with_tax: 0,
      },
      details: [
        {
          id: 0,
          no: 0,
          has_mutual_aid: true,
          category_id: 0,
          category_name: '',
          supplier_id: 0,
          supplier_code: 0,
          supplier_name: '',
          amount_pre_tax: 0,
          amount_with_tax: 0,
          expected_debit_date: '',
          remarks: '',
        },
      ],
    },
    summary: {
      amount_of_outsourcing: 0,
      amount_of_materials: 0,
      amount_of_advance: 0,
      amount: 0,
      sb_amount_of_outsourcing: 0,
      sb_amount_of_materials: 0,
      sb_amount_of_advance: 0,
      sb_amount: 0,
      not_sb_amount_of_outsourcing: 0,
      not_sb_amount_of_materials: 0,
      not_sb_amount_of_advance: 0,
      not_sb_amount: 0,
    },
  },
})

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle, formatAmount } =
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

      <!-- 相互扶助 -->
      <template #[`item.has_mutual_aid`]="{ item }">
        {{ formatBooleanCircle(item.has_mutual_aid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.category_name`]="{ item }">
        {{ formatTextOrDash(item.category_name) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplier_name`]="{ item }">
        {{ formatTextOrDash(item.supplier_name) }}
      </template>

      <!-- 税別 -->
      <template #[`item.amount_pre_tax`]="{ item }">
        {{ formatAmount(item.amount_pre_tax) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amount_with_tax`]="{ item }">
        {{ formatAmount(item.amount_with_tax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expected_debit_date`]="{ item }">
        {{ formatTextOrDash(item.expected_debit_date) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="4"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.outsourcing.summary.amount_pre_tax }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.outsourcing.summary.amount_with_tax }}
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

      <!-- 相互扶助 -->
      <template #[`item.has_mutual_aid`]="{ item }">
        {{ formatBooleanCircle(item.has_mutual_aid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.category_name`]="{ item }">
        {{ formatTextOrDash(item.category_name) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplier_name`]="{ item }">
        {{ formatTextOrDash(item.supplier_name) }}
      </template>

      <!-- 税別 -->
      <template #[`item.amount_pre_tax`]="{ item }">
        {{ formatAmount(item.amount_pre_tax) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amount_with_tax`]="{ item }">
        {{ formatAmount(item.amount_with_tax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expected_debit_date`]="{ item }">
        {{ formatTextOrDash(item.expected_debit_date) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="4"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.materials.summary.amount_pre_tax }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.materials.summary.amount_with_tax }}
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

      <!-- 相互扶助 -->
      <template #[`item.has_mutual_aid`]="{ item }">
        {{ formatBooleanCircle(item.has_mutual_aid) }}
      </template>

      <!-- 区分 -->
      <template #[`item.category_name`]="{ item }">
        {{ formatTextOrDash(item.category_name) }}
      </template>

      <!-- 支払先 -->
      <template #[`item.supplier_name`]="{ item }">
        {{ formatTextOrDash(item.supplier_name) }}
      </template>

      <!-- 税別 -->
      <template #[`item.amount_pre_tax`]="{ item }">
        {{ formatAmount(item.amount_pre_tax) }}
      </template>

      <!-- 税込 -->
      <template #[`item.amount_with_tax`]="{ item }">
        {{ formatAmount(item.amount_with_tax) }}
      </template>

      <!-- 支払期日 -->
      <template #[`item.expected_debit_date`]="{ item }">
        {{ formatTextOrDash(item.expected_debit_date) }}
      </template>

      <!-- 備考 -->
      <template #[`item.remarks`]="{ item }">
        <v-text-field
          v-model="item.remarks"
          variant="outlined"
          density="compact"
          hide-details
          class="min-w-[200px]"
          placeholder="備考を入力"
        />
      </template>

      <template #tfoot>
        <tr
          class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
        >
          <td
            colspan="4"
            class="text-right px-4 py-2 text-base border-x border-gray-300"
          >
            合計
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.advance.summary.amount_pre_tax }}
          </td>

          <td
            class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
          >
            {{ formData.advance.summary.amount_with_tax }}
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
            {{ formData.summary.amount_of_outsourcing }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.amount_of_materials }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.amount_of_advance }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.amount }}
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
            {{ formData.summary.sb_amount_of_outsourcing }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料費</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount_of_materials }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替金</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount_of_advance }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount }}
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
            {{ formData.summary.sb_amount_of_outsourcing }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">材料費</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount_of_materials }}
          </td>
        </tr>
        <tr class="border-b border-gray-300">
          <td class="border-r border-gray-300 px-2 py-1 text-left">立替金</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount_of_advance }}
          </td>
        </tr>
        <tr class="bg-gray-50">
          <td class="border-r border-gray-300 px-2 py-1 text-right">合計</td>
          <td class="px-2 py-1 text-right">
            {{ formData.summary.sb_amount }}
          </td>
        </tr>
      </tbody>
    </v-simple-table>
  </div>
</template>

<style scoped></style>
