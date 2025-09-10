<script setup lang="ts">
import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'
import { useInspectionValidation } from '@/composables/reports/use-inspection-validation'
import { computed, ref } from 'vue'

type Props = {
  currentValues?: ConstructionFinancialData
  isEdit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEdit: false,
  currentValues: () =>
    ({
      materialCost: 0,
      materialCumulative: 0,
      outsourcingCost: 0,
      outsourcingCumulative: 0,
    } as unknown as ConstructionFinancialData),
})

const isEdit = computed(() => props.isEdit)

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

const { makeValidationRules, formatCurrency } = useInspectionValidation()
const rules = computed(() =>
  makeValidationRules(props.currentValues!, items.value)
)

// v-form のバリデーション状態
const formValid = ref(false)

const isDisabled = computed(() => {
  return (
    items.value.materialCost === 0 &&
    items.value.outsourcingCost === 0 &&
    items.value.materialCumulative === 0 &&
    items.value.outsourcingCumulative === 0
  )
})

const handleSave = () => {
  if (!formValid.value) return
  emit('save')
}
</script>

<template>
  <div>
    <v-form v-model="formValid" @submit.prevent="handleSave">
      <div
        v-if="
          currentValues.materialCost > 0 ||
          currentValues.outsourcingCumulative > 0
        "
        class="mt-4"
      >
        <v-row>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の外注費当月:
              {{ formatCurrency(currentValues.outsourcingCost) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費当月:
              {{ formatCurrency(currentValues.materialCost) }}円
            </div>
          </v-col>
        </v-row>
      </div>

      <v-row class="mt-4 mb-4">
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.outsourcingCost"
            :disabled="!isEdit"
            label="当月の外注費（税抜）"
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
            :disabled="!isEdit"
            label="当月の材料費（税抜）"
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
              {{ formatCurrency(currentValues.outsourcingCumulative) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費累計:
              {{ formatCurrency(currentValues.materialCumulative) }}円
            </div>
          </v-col>
        </v-row>
      </div>

      <v-row class="mt-4 mb-4">
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="items.outsourcingCumulative"
            :disabled="!isEdit"
            label="累計の外注費（税抜）"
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
            :disabled="!isEdit"
            label="累計の材料費（税抜）"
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

      <div class="d-flex justify-end gap-3">
        <v-btn variant="outlined" @click="emit('cancel')"> キャンセル </v-btn>

        <v-btn
          color="primaryDark"
          :disabled="isDisabled || !isEdit || isLoading || !formValid"
          :loading="isLoading"
          type="submit"
        >
          仕掛りを登録する
        </v-btn>
      </div>
    </v-form>
  </div>
</template>
