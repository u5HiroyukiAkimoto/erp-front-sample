<script setup lang="ts">
import type { MaterialData } from '@/stores/materials/types'
import { initialMaterialFormData } from '~/stores/materials'

const formData = defineModel<MaterialData>({
  default: {
    ...initialMaterialFormData,
  },
})

type Props = {
  disabled?: boolean
  noEditable?: boolean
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
            v-if="!props.noEditable"
            v-model="formData.stockAmount"
            :required="true"
            label="材料仕入（在庫/バルク）"
            tooltip="材料仕入（在庫/バルク）を入力"
            placeholder="例: 123"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-if="props.noEditable"
            v-model="formData.stockAmount"
            label="材料仕入（在庫/バルク）"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-model="formData.unpaidAmount"
            label="未計上 材料費"
            tooltip="完成報告書に記載の未払材料費のこと"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowNumberField
            v-if="!props.noEditable"
            v-model="formData.endAmount"
            :required="true"
            label="月末材料棚卸高"
            tooltip="月末材料棚卸高を入力"
            placeholder="例: 123"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-if="props.noEditable"
            v-model="formData.endAmount"
            label="月末材料棚卸高"
            class="lg:border-l lg:border-r border-t"
          />
          <UiFormRowDisplay
            v-model="formData.summaryAmount"
            label="当月出庫 材料費"
            tooltip="現場直納、倉庫からの出庫合計"
            class="lg:border-l lg:border-r border-t border-b"
          />
        </div>
      </v-card-item>
    </v-card>

    <div
      v-if="!props.noEditable"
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
