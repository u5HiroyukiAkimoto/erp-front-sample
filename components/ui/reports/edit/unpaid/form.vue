<script setup lang="ts">
import dayjs from 'dayjs'
import type {
  PersistedUnpaidItem,
  NewUnpaidItem,
} from '@/components/containers/reports/edit/unpaid/types'
import { UNPAID_CATEGORY_OPTIONS } from '@/components/containers/reports/edit/unpaid/types'
import { useUnpaidValidation } from '@/composables/reports/use-unpaid-validation'

const isLoading = defineModel<boolean>('isLoading', {
  default: false,
})

// 永続化された未払い項目（表示のみ）
const persistedItems = defineModel<PersistedUnpaidItem[]>('persistedItems', {
  default: () => [],
})

// 新規未払い項目（編集可能）
const newItems = defineModel<NewUnpaidItem[]>('newItems', {
  default: () => [],
})

const emit = defineEmits<{
  save: []
  cancel: []
  addNewItem: []
  updateNewItem: [index: number, updates: Partial<NewUnpaidItem>]
  removeNewItem: [index: number]
}>()

const { validationRules } = useUnpaidValidation()
const rules = validationRules

// 新しい項目を追加
const addUnpaidItem = () => {
  emit('addNewItem')
}

// 新規項目を削除
const removeNewUnpaidItem = (index: number) => {
  emit('removeNewItem', index)
}

// 新規項目を更新
const updateNewItem = (
  index: number,
  field: keyof NewUnpaidItem,
  value: string | number
) => {
  const updates = { [field]: value } as Partial<NewUnpaidItem>
  emit('updateNewItem', index, updates)
}

// 初期項目を追加（新規項目が空の状態の場合）
onMounted(() => {
  if (newItems.value.length === 0 && persistedItems.value.length === 0) {
    addUnpaidItem()
  }
})

// 保存処理
const handleSave = () => {
  emit('save')
}

// 月選択の年月オプションを生成（現在月から1年後まで）
const generateMonthOptions = () => {
  const options = []

  for (let i = 0; i <= 12; i++) {
    const date = dayjs().add(i, 'month')
    const value = date.format('YYYY-MM')
    const label = date.format('YYYY年MM月')

    options.push({ label, value })
  }

  return options
}

const monthOptions = generateMonthOptions()
</script>

<template>
  <v-form @submit.prevent="handleSave">
    <!-- 永続化された未払い項目セクション -->
    <div v-if="persistedItems.length > 0" class="mb-6">
      <h3 class="text-lg font-semibold mb-3">既存の未払い</h3>
      <div class="border rounded">
        <div class="mb-3 bg-gray-100 px-2 pt-1 rounded-t">
          <v-row dense>
            <v-col cols="2"> 発注先 </v-col>
            <v-col cols="2"> 予定金額（税抜） </v-col>
            <v-col cols="2"> 実清算計上金額（税抜） </v-col>
            <v-col cols="2"> 区分 </v-col>
            <v-col cols="2"> 支払期日 </v-col>
            <v-col cols="2"> 理由 </v-col>
          </v-row>
          <v-divider class="mt-2" />
        </div>

        <!-- 永続化された未払い項目（表示のみ） -->
        <div
          v-for="(item, index) in persistedItems"
          :key="`persisted-${item.id}`"
          class="mb-3"
        >
          <v-row align="center" dense>
            <!-- 発注先 -->
            <v-col cols="2">
              <div class="ml-2 p-2 bg-gray-50 rounded text-sm">
                {{ item.payeeName }}
              </div>
            </v-col>

            <!-- 予定金額（税抜） -->
            <v-col cols="2">
              <div class="p-2 bg-gray-50 rounded text-sm text-right">
                {{ item.expectedAmount.toLocaleString() }}円
              </div>
            </v-col>

            <!-- 実清算計上金額（税抜） -->
            <v-col cols="2">
              <div class="p-2 bg-gray-50 rounded text-sm text-right">
                {{ item.actualAmount.toLocaleString() }}円
              </div>
            </v-col>

            <!-- 区分 -->
            <v-col cols="2">
              <div class="p-2 bg-gray-50 rounded text-sm">
                {{ item.category === 'material' ? '材料費' : '外注費' }}
              </div>
            </v-col>

            <!-- 支払期日 -->
            <v-col cols="2">
              <div class="p-2 bg-gray-50 rounded text-sm">
                {{ item.dueDate }}
              </div>
            </v-col>

            <!-- 理由 -->
            <v-col cols="2">
              <div class="p-2 bg-gray-50 rounded text-sm">
                {{ item.reason }}
              </div>
            </v-col>
          </v-row>
          <v-divider v-if="index < persistedItems.length - 1" class="my-3" />
        </div>
      </div>
    </div>

    <!-- 新規未払い項目セクション -->
    <div>
      <h3 class="text-lg font-semibold mb-3">新規未払い</h3>
      <div class="border rounded">
        <div class="mb-3 bg-gray-200 px-2 pt-1 rounded-t">
          <v-row dense>
            <v-col cols="2"> 発注先 </v-col>
            <v-col cols="2"> 予定金額（税抜） </v-col>
            <v-col cols="2"> 実清算計上金額（税抜） </v-col>
            <v-col cols="2"> 区分 </v-col>
            <v-col cols="2"> 支払期日 </v-col>
            <v-col cols="2"> 理由 </v-col>
          </v-row>
          <v-divider class="mt-2" />
        </div>

        <!-- 新規未払い項目（編集可能） -->
        <div
          v-for="(item, index) in newItems"
          :key="`new-${index}`"
          class="mb-3"
        >
          <v-row align="center" dense>
            <!-- 発注先 -->
            <v-col cols="2">
              <v-text-field
                :model-value="item.payeeName"
                variant="outlined"
                color="primaryDark"
                density="compact"
                placeholder="例: ※※※※※※電気株式会社"
                :rules="[rules.payeeName]"
                :loading="isLoading"
                hide-details="auto"
                class="ml-2"
                @update:model-value="updateNewItem(index, 'payeeName', $event)"
              />
            </v-col>

            <!-- 予定金額（税抜） -->
            <v-col cols="2">
              <v-text-field
                :model-value="item.expectedAmount"
                variant="outlined"
                color="primaryDark"
                density="compact"
                type="number"
                min="0"
                step="1"
                suffix="円"
                placeholder="9,999,999"
                :rules="[rules.expectedAmount]"
                :loading="isLoading"
                hide-details="auto"
                @update:model-value="
                  updateNewItem(index, 'expectedAmount', Number($event))
                "
              />
            </v-col>

            <!-- 実清算計上金額（税抜） -->
            <v-col cols="2">
              <v-text-field
                :model-value="item.actualAmount"
                variant="outlined"
                color="primaryDark"
                density="compact"
                type="number"
                min="0"
                step="1"
                suffix="円"
                placeholder="9,999,999"
                :rules="[rules.actualAmount]"
                :loading="isLoading"
                hide-details="auto"
                @update:model-value="
                  updateNewItem(index, 'actualAmount', Number($event))
                "
              />
            </v-col>

            <!-- 区分 -->
            <v-col cols="2">
              <v-select
                :model-value="item.category"
                :items="UNPAID_CATEGORY_OPTIONS"
                item-title="label"
                item-value="value"
                variant="outlined"
                color="primaryDark"
                density="compact"
                :loading="isLoading"
                hide-details="auto"
                @update:model-value="updateNewItem(index, 'category', $event)"
              />
            </v-col>

            <!-- 入金予定月 -->
            <v-col cols="2">
              <v-select
                :model-value="item.dueDate"
                :items="monthOptions"
                item-title="label"
                item-value="value"
                variant="outlined"
                color="primaryDark"
                density="compact"
                placeholder="選択"
                :rules="[rules.dueDate]"
                :loading="isLoading"
                hide-details="auto"
                @update:model-value="updateNewItem(index, 'dueDate', $event)"
              />
            </v-col>

            <!-- 理由 -->
            <v-col cols="2">
              <div class="flex items-center gap-1">
                <v-text-field
                  :model-value="item.reason"
                  variant="outlined"
                  color="primaryDark"
                  density="compact"
                  placeholder="自由記入欄 50文字ぐらい"
                  maxlength="50"
                  :rules="[rules.reason]"
                  :loading="isLoading"
                  hide-details="auto"
                  @update:model-value="updateNewItem(index, 'reason', $event)"
                />

                <v-btn
                  icon="mdi-delete-outline"
                  color="error"
                  variant="text"
                  size="small"
                  @click="removeNewUnpaidItem(index)"
                />
              </div>
            </v-col>
          </v-row>
          <v-divider v-if="index < newItems.length - 1" class="my-3" />
        </div>

        <!-- 追加ボタン -->
        <div class="flex justify-center mb-3">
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
      </div>
    </div>

    <!-- アクションボタン -->
    <v-form class="mt-4 flex justify-center gap-4">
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
        :disabled="newItems.length === 0"
        :loading="isLoading"
        type="submit"
      >
        未払いを登録する
      </v-btn>
    </v-form>
  </v-form>
</template>
