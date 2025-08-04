<script setup lang="ts">
import type { InspectionFormProps } from '@/components/containers/reports/edit/inspection/types'
import type { InspectionUpdateParams } from '@/stores/reports/edit/types'

const {
  currentMaterialCost = 0,
  currentSubcontractingCost = 0,
  loading = false,
} = defineProps<InspectionFormProps>()

// defineModelを使用してv-modelを簡潔に定義
const items = defineModel<InspectionUpdateParams>('items', {
  default: {
    materialCost: 0,
    subcontractingCost: 0,
  },
})

const emit = defineEmits<{
  save: []
  cancel: []
}>()

// バリデーションルール
const rules = {
  required: (value: number) => value >= 0 || '0以上の値を入力してください',
}

// 数値フォーマット
const formatCurrency = (value: number) => {
  return value.toLocaleString()
}

// フォームの妥当性
const formValid = ref(false)

// 保存処理
const handleSave = () => {
  if (formValid.value) {
    emit('save')
  }
}
</script>

<template>
  <div>
    <v-form v-model="formValid" @submit.prevent="handleSave">
      <!-- 現在値表示 -->
      <div
        v-if="currentMaterialCost > 0 || currentSubcontractingCost > 0"
        class="mt-4"
      >
        <v-row>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の外注費: {{ formatCurrency(currentSubcontractingCost) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費: {{ formatCurrency(currentMaterialCost) }}円
            </div>
          </v-col>
        </v-row>
      </div>

      <v-row class="mt-4 mb-4">
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.subcontractingCost"
            label="外注費（税抜）"
            variant="outlined"
            color="primaryDark"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.required]"
            :loading="loading"
            hide-details="auto"
          />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.materialCost"
            label="材料費（税抜）"
            color="primaryDark"
            variant="outlined"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.required]"
            :loading="loading"
            hide-details="auto"
          />
        </v-col>
      </v-row>

      <!-- アクションボタン -->
      <div class="d-flex justify-end gap-3">
        <v-btn variant="outlined" @click="emit('cancel')"> キャンセル </v-btn>

        <v-btn
          color="primaryDark"
          :disabled="!formValid"
          :loading="loading"
          type="submit"
        >
          仕掛りを登録する
        </v-btn>
      </div>
    </v-form>
  </div>
</template>

<style scoped>
.gap-3 {
  gap: 12px;
}
</style>
