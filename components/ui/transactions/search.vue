<script setup lang="ts">
import { watch, ref } from 'vue'
import { IS_SB_RELATED_TYPE_OPTIONS } from '@/constants/transactions/search'
import type { SearchConditions } from '@/components/containers/transactions/types/search'

type Items = {
  value: number
  title: string
}

type Props = {
  orders: Items[]
  suppliers: Items[]
  departmentOptions: Items[]
}

const props = defineProps<Props>()

const searchConditions = defineModel<SearchConditions>({
  default: {
    tab: 'all',
    branchCode: '',
    departmentId: null,
    projectName: '',
    orderIds: [],
    orderName: '',
    supplierId: null,
    recordingStart: '',
    recordingEnd: '',
    createdStart: '',
    createdEnd: '',
    categoryName: '',
    isSbRelated: null,
    debitsDate: '',
    amountMin: null,
    amountMax: null,
    remarks: '',
  },
})

const emit = defineEmits(['submit'])
const recordingError = ref('')

const handleSubmit = (e?: Event) => {
  if (e) e.preventDefault()

  recordingError.value = ''
  const { recordingStart, recordingEnd, tab } = searchConditions.value

  const hasStart = recordingStart !== '' && recordingStart != null
  const hasEnd = recordingEnd !== '' && recordingEnd != null
  const onlyOneSide = (hasStart && !hasEnd) || (!hasStart && hasEnd)

  if (onlyOneSide) {
    // タブごとにエラーメッセージを切り替え
    recordingError.value =
      tab === 'debits'
        ? '計上日の開始日と終了日の範囲が不正です。 エラーコード: 5002'
        : '日付の範囲が不正です。 エラーコード: 5008'
    return
  }

  emit('submit')
}

/**
 * 両方の月入力を監視してエラー自動クリア
 */
watch(
  () => [
    searchConditions.value.recordingStart,
    searchConditions.value.recordingEnd,
  ],
  ([start, end]) => {
    const hasStart = start !== '' && start != null
    const hasEnd = end !== '' && end != null

    // 両方入力済みまたは両方未入力ならエラーを消す
    if ((hasStart && hasEnd) || (!hasStart && !hasEnd)) {
      recordingError.value = ''
    }
  }
)

// 入力リセット関数
const resetForm = () => {
  Object.assign(searchConditions.value, {
    branchCode: '',
    departmentId: null,
    projectName: '',
    orderIds: [],
    orderName: '',
    supplierId: null,
    recordingStart: '',
    recordingEnd: '',
    createdStart: '',
    createdEnd: '',
    categoryName: '',
    isSbRelated: null,
    debitsDate: '',
    amountMin: null,
    amountMax: null,
    remarks: '',
  })
  recordingError.value = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 支社名/支店名 -->
      <!-- FIXME: 支社名/支店名の入力フィールドを追加 -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.branchCode"
          label="拠点名"
          tooltip="拠点名を入力してください。"
          placeholder="拠点名を入力"
        />
        <div v-if="recordingError" class="text-red-600 text-sm mt-1">
          {{ recordingError }}
        </div>
      </v-col>

      <!-- 部門名/部門略称 -->
      <v-col cols="12" md="2">
        <UiFormAutocomplete
          v-model="searchConditions.departmentId"
          label="所属部署"
          tooltip="部門名を入力、選択してください。"
          :items="props.departmentOptions"
          placeholder="所属部署を選択"
        />
      </v-col>

      <!-- プロジェクト名 -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.projectName"
          label="プロジェクト名"
          tooltip="プロジェクト名を入力してください。"
          placeholder="プロジェクト名を入力"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="3">
        <UiFormAutocomplete
          v-model="searchConditions.orderIds"
          :items="orders"
          :chips="true"
          :multiple="true"
          label="オーダーID/物件ID"
          tooltip="工事、保守を問わず、入出金管理を行う1つ1つの案件管理用のコードを入力してください。部分一致で検索可、複数検索可。"
          placeholder="オーダーを選択してください"
        />
      </v-col>

      <!-- 取引先 -->
      <v-col cols="12" md="3">
        <UiFormAutocomplete
          v-model="searchConditions.supplierId"
          :items="suppliers"
          :label="searchConditions.tab === 'credits' ? '顧客' : '取引先'"
          :tooltip="
            searchConditions.tab === 'credits'
              ? '顧客名を入力してください。'
              : '取引先名を入力してください。'
          "
          :placeholder="
            searchConditions.tab === 'credits'
              ? '顧客を選択してください'
              : '取引先を選択してください'
          "
        />
      </v-col>

      <!-- 工事名 -->
      <v-col cols="12" md="3">
        <UiFormTextField
          v-model="searchConditions.orderName"
          label="工事名"
          tooltip="工事や業務の名称を入力してください。部分一致で検索が可能で、登録済みの工事名の候補が表示されます。文字数は50文字程度まで入力可能です。"
          placeholder="工事名を入力"
        />
      </v-col>

      <!-- 科目名 -->
      <v-col cols="12" md="3">
        <UiFormTextField
          v-model="searchConditions.categoryName"
          label="科目名"
          :tooltip="
            searchConditions.tab === 'debits'
              ? '外注・材料・立替金のいずれかを入力してください。'
              : '科目名を入力してください。'
          "
          placeholder="科目名を入力"
        />
      </v-col>

      <!-- 作成日 -->
      <v-col cols="12" md="3">
        <UiFormDateRange
          v-model:start="searchConditions.createdStart"
          v-model:end="searchConditions.createdEnd"
          label="作成日"
          tooltip="システムに登録した日を入力して下い。"
        />
      </v-col>

      <!-- 計上期間 -->
      <v-col cols="12" md="3">
        <UiFormMonthRange
          v-model:start="searchConditions.recordingStart"
          v-model:end="searchConditions.recordingEnd"
          label="計上期間"
          tooltip="売上、支払情報の計上月を入力してください。"
          start-placeholder="開始月を選択"
          end-placeholder="終了月を選択"
          :error-messages="recordingError ? [recordingError] : []"
        />
      </v-col>

      <!-- SB関連工事か否か -->
      <v-col cols="12" md="3">
        <UiFormSelect
          v-model="searchConditions.isSbRelated"
          label="SB関連工事か否か"
          tooltip="SB関連の工事であるかを選択してください。"
          :items="IS_SB_RELATED_TYPE_OPTIONS"
          placeholder="SB関連工事か否かを選択"
        />
      </v-col>

      <!-- 金額範囲 -->
      <v-col cols="12" md="4">
        <UiFormAmountRange
          v-model:min-value="searchConditions.amountMin"
          v-model:max-value="searchConditions.amountMax"
          label="金額範囲"
          :tooltip="
            searchConditions.tab === 'credits'
              ? '売上額について範囲検索ができます。'
              : searchConditions.tab === 'debits'
              ? '支払額について範囲検索ができます。'
              : '支払額や売上額について範囲検索ができます。'
          "
        />
      </v-col>

      <!-- 枝番号 -->
      <template v-if="searchConditions.tab !== 'debits'">
        <v-col cols="12" md="3">
          <UiFormTextField
            v-model="searchConditions.branchCode"
            label="枝番号"
            tooltip="同一のオーダーIDに対して複数の入金がある際に入力してください。"
            placeholder="枝番号を入力"
          />
        </v-col>
      </template>

      <!-- 支払先名 -->
      <template v-if="searchConditions.tab === 'debits'">
        <!-- 支払予定日 -->
        <v-col cols="12" md="2">
          <UiFormDate
            v-model="searchConditions.debitsDate"
            label="支払予定日"
            tooltip="支払予定日を入力してください。"
            placeholder="支払予定日を選択"
          />
        </v-col>

        <!-- 支払方法: 削除済 -->
      </template>

      <!-- 備考 -->
      <v-col cols="12">
        <UiFormTextField
          v-model="searchConditions.remarks"
          label="備考"
          tooltip="備考に該当する検索文字列が存在する場合のみ表示されます。"
          rows="2"
          placeholder="備考を入力"
        />
      </v-col>
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="grey-lighten-1" width="120" @click="resetForm">
        リセット
      </v-btn>
      <v-btn color="primaryDark" width="120" type="submit" class="ml-4">
        検索
      </v-btn>
    </v-col>
  </v-form>
</template>
