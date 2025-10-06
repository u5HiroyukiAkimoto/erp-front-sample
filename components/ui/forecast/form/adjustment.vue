<script setup lang="ts">
import type { AdjustmentData } from '@/stores/forecast/types'
import { initialAdjustmentFormData } from '@/stores/forecast/'

const props = defineProps<{
  noEditable?: boolean
}>()

const formData = defineModel<AdjustmentData>({
  default: {
    ...initialAdjustmentFormData,
  },
})
</script>

<template>
  <v-card flat tile>
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          在庫棚卸差分
        </span>
      </v-card-title>
      <div class="flex-col lg:grid lg:grid-cols-1">
        <UiFormRowNumberField
          v-if="!props.noEditable"
          v-model="formData.amount"
          label="差額"
          tooltip="差額を入力"
          placeholder="例: 123"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-if="props.noEditable"
          v-model="formData.amount"
          label="差額"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowTextField
          v-if="!props.noEditable"
          v-model="formData.remarks"
          label="備考欄"
          tooltip="備考を入力"
          placeholder="例: 特になし"
          class="lg:border-l lg:border-r border-t border-b"
        />
        <UiFormRowDisplay
          v-if="props.noEditable"
          v-model="formData.remarks"
          label="備考欄"
          class="lg:border-l lg:border-r border-t border-b"
        />
      </div>
    </v-card-item>
  </v-card>
</template>

<style scoped>
:deep(.v-card-item) {
  @apply !p-0;
}
</style>
