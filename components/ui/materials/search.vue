<script setup lang="ts">
import type {
  SearchConditions,
  DepartmentOption,
} from '~/components/containers/forecast/types/search'

type Props = {
  departmentOptions: DepartmentOption[]
}
const props = defineProps<Props>()

const searchConditions = defineModel<SearchConditions>({
  default: {
    recordingDate: '',
    departmentId: null,
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

const canSearch = computed(() => {
  return !!(
    searchConditions.value.recordingDate && searchConditions.value.departmentId
  )
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <v-form @submit.prevent="handleSubmit">
      <v-row dense class="items-end">
        <!-- 対象年月選択 -->
        <v-col cols="12" md="4">
          <UiFormMonthSelect
            v-model:start="searchConditions.recordingDate"
            label="対象年月"
            tooltip="対象年月を選択してください"
            placeholder="対象年月を選択"
          />
        </v-col>

        <!-- 部署名 -->
        <v-col cols="12" md="6">
          <UiFormAutocomplete
            v-model="searchConditions.departmentId"
            label="部署名"
            tooltip="部署名を選択してください"
            :items="props.departmentOptions"
            placeholder="部署名を選択"
          />
        </v-col>
        <v-col cols="12" md="2">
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
