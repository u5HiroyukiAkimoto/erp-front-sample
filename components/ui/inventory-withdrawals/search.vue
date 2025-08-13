<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/inventory-withdrawals/types/search'
import { getInitialInventoriesSearchData } from '~/stores/inventory-withdrawals'
import dayjs from 'dayjs'

const emit = defineEmits(['update:modelValue', 'submit'])

const searchConditions = defineModel<SearchConditions>({
  default: getInitialInventoriesSearchData(),
})

// recordingEnd を recordingStart から補完する
const complementEndDate = () => {
  if (searchConditions.value.recordingStart) {
    const start = dayjs(searchConditions.value.recordingStart)
    const end = start.endOf('month')
    searchConditions.value.recordingEnd = end.format('YYYY-MM-DD')
  } else {
    searchConditions.value.recordingEnd = ''
  }
}

const handleSubmit = () => {
  complementEndDate()
  emit('submit')
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <v-form @submit.prevent="handleSubmit">
      <v-row dense>
        <!-- 月選択 -->
        <v-col cols="12" md="4">
          <UiFormMonthSelect
            v-model:start="searchConditions!.recordingStart"
            label="検索月選択"
            tooltip="検索月を選択してください"
            placeholder="月を選択"
            :emit-on-change="true"
            @change="handleSubmit"
          />
        </v-col>
      </v-row>
    </v-form>
  </div>
</template>
