<script setup lang="ts">
import type { InspectionFormProps } from '@/components/containers/reports/edit/inspection/types'
import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'
import { useInspectionValidation } from '@/composables/reports/use-inspection-validation'

withDefaults(defineProps<InspectionFormProps>(), {
  currentMaterialCost: 0,
  currentOutsourcingCost: 0,
  currentMaterialCumulative: 0,
  currentOutsourcingCumulative: 0,
})

const isLoading = defineModel<boolean>('isLoading', {
  default: false,
})

const items = defineModel<InspectionFormData>('items', {
  default: {
    materialCost: 0,
    materialCumulative: 0,
    outsourcingCost: 0,
    outsourcingCumulative: 0,
  },
})

const emit = defineEmits<{
  save: []
  cancel: []
}>()

const { validationRules, formatCurrency } = useInspectionValidation()
const rules = validationRules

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
        v-if="currentMaterialCumulative > 0 || currentOutsourcingCumulative > 0"
        class="mt-4"
      >
        <v-row>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の外注費当月:
              {{ formatCurrency(currentOutsourcingCost) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費当月:
              {{ formatCurrency(currentMaterialCost) }}円
            </div>
          </v-col>
        </v-row>
      </div>

      <v-row class="mt-4 mb-4">
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.outsourcingCost"
            label="外注費（税抜）"
            variant="outlined"
            color="primaryDark"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.outsourcingCost]"
            :loading="isLoading"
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
            :rules="[rules.materialCost]"
            :loading="isLoading"
            hide-details="auto"
          />
        </v-col>
      </v-row>

      <div>
        <v-row>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の外注費累計:
              {{ formatCurrency(currentOutsourcingCumulative) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費累計:
              {{ formatCurrency(currentMaterialCumulative) }}円
            </div>
          </v-col>
        </v-row>
      </div>

      <v-row class="mt-4 mb-4">
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.outsourcingCumulative"
            label="外注費（税抜）"
            variant="outlined"
            color="primaryDark"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.outsourcingCumulative]"
            :loading="isLoading"
            hide-details="auto"
          />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.materialCumulative"
            label="材料費（税抜）"
            color="primaryDark"
            variant="outlined"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.materialCumulative]"
            :loading="isLoading"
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
          :loading="isLoading"
          type="submit"
        >
          仕掛りを登録する
        </v-btn>
      </div>
    </v-form>
  </div>
</template>
