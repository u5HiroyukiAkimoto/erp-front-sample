<script setup lang="ts">
import type { MaterialData } from '@/stores/forecast/types'
import { initialMaterialFormData } from '@/stores/forecast/material'

const formData = defineModel<MaterialData>({
  default: {
    ...initialMaterialFormData,
  },
})

type Props = {
  isShowOnly: boolean
  disabled?: boolean
}
const props = defineProps<Props>()

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <v-card flat tile>
      <v-card-item>
        <v-card-title v-if="props.isShowOnly" class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2"> 原材料 </span>
        </v-card-title>
        <div class="flex-col lg:grid lg:grid-cols-1">
          <UiFormRowDisplay
            v-model="formData.startAmount"
            label="月初材料棚卸高"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-model="formData.debitsAmount"
            label="材料仕入（現場）"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowNumberField
            v-if="!isShowOnly"
            v-model="formData.stockAmount"
            :required="true"
            label="材料仕入（在庫/バルク）"
            tooltip="材料仕入（在庫/バルク）を入力"
            placeholder="例: 123"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-if="isShowOnly"
            v-model="formData.stockAmount"
            label="材料仕入（在庫/バルク）"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-model="formData.unpaidAmount"
            label="未払 材料費"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowNumberField
            v-if="!isShowOnly"
            v-model="formData.endAmount"
            :required="true"
            label="月末材料棚卸高"
            tooltip="月末材料棚卸高を入力"
            placeholder="例: 123"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-if="isShowOnly"
            v-model="formData.endAmount"
            label="月末材料棚卸高"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-model="formData.summaryAmount"
            label="当月発生 材料費"
            class="lg:border-l lg:border-r border-t border-b"
          />
        </div>
      </v-card-item>
    </v-card>

    <div
      v-if="!props.isShowOnly"
      class="lg:col-span-2 flex gap-10 my-10 justify-center"
    >
      <v-btn :disabled="props.disabled" color="primaryDark" type="submit">
        更新する
      </v-btn>
    </div>
  </form>
</template>

<style scoped>
:deep(.v-card-item) {
  @apply !p-0;
}
</style>
