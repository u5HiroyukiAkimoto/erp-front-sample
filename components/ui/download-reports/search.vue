<script setup lang="ts">
import type {
  SearchConditions,
  DepartmentOption,
  LocationOption,
} from '~/components/containers/download-reports/types/search'

type Props = {
  departmentOptions: DepartmentOption[]
  locationOptions: LocationOption[]
}
const props = defineProps<Props>()

const searchConditions = defineModel<SearchConditions>({
  default: {
    recordingDate: '',
    departmentId: null,
    locationId: null,
    reportType: undefined,
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

const canSearch = computed(() => {
  return !!(
    searchConditions.value.recordingDate &&
    searchConditions.value.departmentId &&
    searchConditions.value.locationId &&
    searchConditions.value.reportType
  )
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <v-form @submit.prevent="handleSubmit">
      <v-row dense class="items-end">
        <!-- 拠点名 -->
        <v-col cols="12" md="3">
          <UiFormAutocomplete
            v-model="searchConditions.locationId"
            label="拠点名"
            tooltip="拠点名を選択してください"
            :items="props.locationOptions"
            placeholder="拠点名を選択"
          />
        </v-col>

        <!-- 部門選択 -->
        <v-col cols="12" md="3">
          <UiFormAutocomplete
            v-model="searchConditions.departmentId"
            label="部門"
            tooltip="部門を選択してください"
            :items="props.departmentOptions"
            placeholder="部門を選択"
          />
        </v-col>

        <!-- 対象年月選択 -->
        <v-col cols="12" md="2">
          <UiFormMonthSelect
            v-model:start="searchConditions.recordingDate"
            label="対象年月"
            tooltip="対象年月を選択してください"
            placeholder="対象年月を選択"
          />
        </v-col>
        <v-col cols="12" md="3">
          <UiFormSelect
            v-model="searchConditions.reportType"
            label="出力帳票の種類"
            placeholder="出力帳票の種類を選択"
            tooltip="出力帳票の種類を選択してください"
            :items="[
              { label: '入金報告書', value: 'credit' },
              { label: '支払報告書', value: 'debit' },
            ]"
          />
        </v-col>
      </v-row>

      <v-row class="justify-center mt-4">
        <v-col cols="auto">
          <v-btn
            :disabled="!canSearch"
            color="primaryDark"
            width="120"
            class="mb-1"
            type="submit"
          >
            検索
          </v-btn>
        </v-col>
      </v-row>
    </v-form>
  </div>
</template>
