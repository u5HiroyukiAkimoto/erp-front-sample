<script setup lang="ts">
import type {
  UnpaidFormProps,
  UnpaidItem,
} from '@/components/containers/reports/edit/unpaid/types'
import { UNPAID_CATEGORY_OPTIONS } from '@/components/containers/reports/edit/unpaid/types'

withDefaults(defineProps<UnpaidFormProps>(), {
  currentMaterialCumulative: 0,
  currentOutsourcingCumulative: 0,
})

const isLoading = defineModel<boolean>('isLoading', {
  default: false,
})

// 未払い項目の配列
const unpaidItems = defineModel<UnpaidItem[]>('items', {
  default: () => [],
})

const emit = defineEmits<{
  save: []
  cancel: []
}>()

// 数値フォーマット
const formatCurrency = (value: number) => value.toLocaleString()

// フォームの妥当性
const formValid = ref(false)

// 簡単なUUID生成関数
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 新しい項目を追加
const addUnpaidItem = () => {
  const newItem: UnpaidItem = {
    id: generateId(),
    supplier: '',
    amount: 0,
    category: 'material',
    expectedPaymentMonth: '',
    reason: '',
  }
  unpaidItems.value.push(newItem)
}

// 項目を削除
const removeUnpaidItem = (index: number) => {
  unpaidItems.value.splice(index, 1)
}

// バリデーションルール
const rules = {
  required: (value: string | number) => {
    if (typeof value === 'string') {
      return !!value || '必須項目です'
    }
    return value > 0 || '0より大きい値を入力してください'
  },
  supplier: (value: string) => !!value.trim() || '発注先を入力してください',
  amount: (value: number) => value > 0 || '0より大きい金額を入力してください',
  expectedPaymentMonth: (value: string) =>
    !!value || '入金予定月を選択してください',
  reason: (value: string) => !!value.trim() || '理由を入力してください',
}

// 初期項目を追加（空の状態の場合）
onMounted(() => {
  if (unpaidItems.value.length === 0) {
    addUnpaidItem()
  }
})

// 保存処理
const handleSave = () => {
  if (formValid.value) {
    emit('save')
  }
}

// 月選択の年月オプションを生成（現在月から1年後まで）
const generateMonthOptions = () => {
  const options = []
  const currentDate = new Date()

  for (let i = 0; i <= 12; i++) {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + i,
      1
    )
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const value = `${year}-${month}`
    const label = `${year}年${month}月`

    options.push({ label, value })
  }

  return options
}

const monthOptions = generateMonthOptions()
</script>

<template>
  <div>
    <v-form v-model="formValid" @submit.prevent="handleSave">
      <!-- 現在値表示 -->
      <div
        v-if="currentMaterialCumulative > 0 || currentOutsourcingCumulative > 0"
        class="mt-4 mb-6"
      >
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

      <!-- 未払い処理テーブル -->
      <div class="mb-6">
        <h4 class="text-lg font-semibold mb-4">未払い処理</h4>

        <!-- ヘッダー -->
        <v-row class="mb-2">
          <v-col cols="12" md="3">
            <div class="text-sm font-medium text-grey-darken-2">発注先</div>
          </v-col>
          <v-col cols="12" md="2">
            <div class="text-sm font-medium text-grey-darken-2">
              金額（税抜）
            </div>
          </v-col>
          <v-col cols="12" md="2">
            <div class="text-sm font-medium text-grey-darken-2">
              区分（材料費/外注費）
            </div>
          </v-col>
          <v-col cols="12" md="2">
            <div class="text-sm font-medium text-grey-darken-2">入金予定月</div>
          </v-col>
          <v-col cols="12" md="2">
            <div class="text-sm font-medium text-grey-darken-2">理由</div>
          </v-col>
          <v-col cols="12" md="1">
            <div class="text-sm font-medium text-grey-darken-2">操作</div>
          </v-col>
        </v-row>

        <!-- 未払い項目 -->
        <div v-for="(item, index) in unpaidItems" :key="item.id" class="mb-3">
          <v-row>
            <!-- 発注先 -->
            <v-col cols="12" md="3">
              <v-text-field
                v-model="item.supplier"
                variant="outlined"
                color="primaryDark"
                density="compact"
                placeholder="例: ※※※※※※電気株式会社"
                :rules="[rules.supplier]"
                :loading="isLoading"
                hide-details="auto"
              />
            </v-col>

            <!-- 金額（税抜） -->
            <v-col cols="12" md="2">
              <v-text-field
                v-model.number="item.amount"
                variant="outlined"
                color="primaryDark"
                density="compact"
                type="number"
                min="0"
                step="1"
                suffix="円"
                placeholder="9,999,999"
                :rules="[rules.amount]"
                :loading="isLoading"
                hide-details="auto"
              />
            </v-col>

            <!-- 区分 -->
            <v-col cols="12" md="2">
              <v-select
                v-model="item.category"
                :items="UNPAID_CATEGORY_OPTIONS"
                item-title="label"
                item-value="value"
                variant="outlined"
                color="primaryDark"
                density="compact"
                :loading="isLoading"
                hide-details="auto"
              />
            </v-col>

            <!-- 入金予定月 -->
            <v-col cols="12" md="2">
              <v-select
                v-model="item.expectedPaymentMonth"
                :items="monthOptions"
                item-title="label"
                item-value="value"
                variant="outlined"
                color="primaryDark"
                density="compact"
                placeholder="選択"
                :rules="[rules.expectedPaymentMonth]"
                :loading="isLoading"
                hide-details="auto"
              />
            </v-col>

            <!-- 理由 -->
            <v-col cols="12" md="2">
              <v-text-field
                v-model="item.reason"
                variant="outlined"
                color="primaryDark"
                density="compact"
                placeholder="自由記入欄 50文字ぐらい"
                maxlength="50"
                :rules="[rules.reason]"
                :loading="isLoading"
                hide-details="auto"
              />
            </v-col>

            <!-- 削除ボタン -->
            <v-col cols="12" md="1" class="d-flex align-center">
              <v-btn
                v-if="unpaidItems.length > 1"
                icon="mdi-delete"
                color="error"
                variant="text"
                size="small"
                @click="removeUnpaidItem(index)"
              />
            </v-col>
          </v-row>
        </div>

        <!-- 追加ボタン -->
        <div class="d-flex justify-center mt-4">
          <v-btn
            color="grey-lighten-1"
            variant="outlined"
            prepend-icon="mdi-plus"
            @click="addUnpaidItem"
          >
            追加する
          </v-btn>
        </div>
      </div>

      <!-- アクションボタン -->
      <div class="d-flex justify-center gap-3 mt-8">
        <v-btn
          color="grey-lighten-1"
          variant="outlined"
          size="large"
          @click="emit('cancel')"
        >
          キャンセル
        </v-btn>

        <v-btn
          color="primaryDark"
          size="large"
          :disabled="!formValid || unpaidItems.length === 0"
          :loading="isLoading"
          type="submit"
        >
          未払いを登録する
        </v-btn>
      </div>
    </v-form>
  </div>
</template>
