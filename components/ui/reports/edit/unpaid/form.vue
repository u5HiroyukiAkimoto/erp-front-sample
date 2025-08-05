<script setup lang="ts">
import type { UnpaidItem } from '@/components/containers/reports/edit/unpaid/types'
import { UNPAID_CATEGORY_OPTIONS } from '@/components/containers/reports/edit/unpaid/types'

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
  <v-form v-model="formValid" @submit.prevent="handleSave">
    <!-- 未払い処理セクション -->
    <v-card variant="plain" class="mb-6">
      <v-card-text class="border">
        <!-- テーブルヘッダー -->
        <div class="mb-3 bg-gray-200 px-4 pb-1 rounded">
          <v-row>
            <v-col cols="3" class="py-2">
              <div class="text-body-2">発注先</div>
            </v-col>
            <v-col cols="2" class="py-2">
              <div class="text-body-2">金額（税抜）</div>
            </v-col>
            <v-col cols="2" class="py-2">
              <div class="text-body-2">区分（材料費/外注費）</div>
            </v-col>
            <v-col cols="2" class="py-2">
              <div class="text-body-2">入金予定月</div>
            </v-col>
            <v-col cols="2" class="py-2">
              <div class="text-body-2">理由</div>
            </v-col>
            <v-col cols="1" class="py-2">
              <div class="text-body-2">操作</div>
            </v-col>
          </v-row>
          <v-divider class="mt-2" />
        </div>

        <!-- 未払い項目 -->
        <div
          v-for="(item, index) in unpaidItems"
          :key="item.id"
          class="unpaid-item mb-3"
        >
          <v-row align="center">
            <!-- 発注先 -->
            <v-col cols="3">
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
            <v-col cols="2">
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
            <v-col cols="2">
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
            <v-col cols="2">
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
            <v-col cols="2">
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
            <v-col cols="1" class="d-flex justify-center">
              <v-btn
                v-if="unpaidItems.length > 1"
                icon="mdi-delete-outline"
                color="error"
                variant="text"
                size="small"
                @click="removeUnpaidItem(index)"
              />
            </v-col>
          </v-row>
          <v-divider v-if="index < unpaidItems.length - 1" class="my-3" />
        </div>

        <!-- 追加ボタン -->
        <div class="d-flex justify-center mt-6">
          <v-btn
            color="primaryDark"
            variant="outlined"
            prepend-icon="mdi-plus"
            :disabled="isLoading"
            @click="addUnpaidItem"
          >
            追加する
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- アクションボタン -->
    <div class="d-flex justify-center gap-4">
      <v-btn
        color="grey"
        variant="outlined"
        size="large"
        min-width="120"
        :disabled="isLoading"
        @click="emit('cancel')"
      >
        キャンセル
      </v-btn>

      <v-btn
        color="primaryDark"
        size="large"
        min-width="160"
        :disabled="!formValid || unpaidItems.length === 0"
        :loading="isLoading"
        type="submit"
      >
        未払いを登録する
      </v-btn>
    </div>
  </v-form>
</template>
