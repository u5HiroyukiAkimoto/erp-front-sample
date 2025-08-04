<script setup lang="ts">
interface Props {
  materialCost: number
  subcontractingCost: number
  currentMaterialCost?: number
  currentSubcontractingCost?: number
  loading?: boolean
}

const {
  materialCost,
  subcontractingCost,
  currentMaterialCost = 0,
  currentSubcontractingCost = 0,
  loading = false,
} = defineProps<Props>()

const emit = defineEmits<{
  'update:materialCost': [value: number]
  'update:subcontractingCost': [value: number]
  'update:isFormValid': [value: boolean]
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

// フォーム妥当性の監視
watch(formValid, (newValue) => {
  emit('update:isFormValid', newValue)
})

// 保存処理
const handleSave = () => {
  if (formValid.value) {
    emit('save')
  }
}

// 値の更新処理
const updateMaterialCost = (value: string | number) => {
  const numValue = typeof value === 'string' ? parseFloat(value) || 0 : value
  emit('update:materialCost', numValue)
}

const updateSubcontractingCost = (value: string | number) => {
  const numValue = typeof value === 'string' ? parseFloat(value) || 0 : value
  emit('update:subcontractingCost', numValue)
}
</script>

<template>
  <div>
    <v-form v-model="formValid" @submit.prevent="handleSave">
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="materialCost"
            label="材料費（税抜）"
            variant="outlined"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.required]"
            :loading="loading"
            hide-details="auto"
            @update:model-value="updateMaterialCost"
          />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field
            :model-value="subcontractingCost"
            label="外注費（税抜）"
            variant="outlined"
            type="number"
            min="0"
            step="1"
            suffix="円"
            :rules="[rules.required]"
            :loading="loading"
            hide-details="auto"
            @update:model-value="updateSubcontractingCost"
          />
        </v-col>
      </v-row>

      <!-- 現在値表示 -->
      <div
        v-if="currentMaterialCost > 0 || currentSubcontractingCost > 0"
        class="mt-4 mb-4"
      >
        <v-row>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の材料費: {{ formatCurrency(currentMaterialCost) }}円
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-body-2 text-grey-darken-1">
              現在の外注費: {{ formatCurrency(currentSubcontractingCost) }}円
            </div>
          </v-col>
        </v-row>
      </div>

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
