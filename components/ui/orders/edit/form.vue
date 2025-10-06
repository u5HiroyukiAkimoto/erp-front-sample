<script setup lang="ts">
import { initialOrdersFormData } from '@/stores/orders/edit'
import { CONSTRUCTION_STATUS_OPTIONS } from '@/constants/orders'
import type {
  OrderData as OrdersEditData,
  ProjectOption,
  EmployeeOption,
} from '@/components/containers/orders/edit/types'

type Props = {
  projects?: ProjectOption[]
  employees?: EmployeeOption[]
}

const props = withDefaults(defineProps<Props>(), {
  projects: () => [],
  employees: () => [],
})

const formData = defineModel<OrdersEditData>({
  default: initialOrdersFormData,
})

const emit = defineEmits(['submit', 'cancel'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'orders-new')
console.log('route.name:', route.name)

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.code"
        :required="true"
        label="オーダーID"
        tooltip="オーダーIDを入力"
        placeholder="例: order123"
        class="lg:border-l lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.siteId"
        label="サイトID"
        tooltip="サイトIDを入力"
        placeholder="例: site123"
        class="lg:border-r border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.projectId"
        :required="true"
        label="プロジェクト名"
        tooltip="プロジェクトIDを入力すると表示されます"
        placeholder="例: プロジェクト XXX"
        :items="props.projects"
        class="lg:border-r border-t lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: 〇〇工事"
        class="lg:border-r border-t"
      />

      <UiFormRowRadio
        v-model="formData.constructionStatusId"
        :required="true"
        label="オーダーステータス"
        tooltip="オーダーステータスを選択"
        :options="CONSTRUCTION_STATUS_OPTIONS"
        class="lg:border-l lg:border-r border-t border-b"
        with-border-bottom
      />

      <UiFormRowAutocomplete
        v-model="formData.employeeId"
        :required="true"
        label="担当者"
        tooltip="担当者を入力すると表示されます"
        placeholder="例: 田中太郎"
        :items="props.employees"
        class="lg:border-r border-t border-b"
        with-border-bottom
      />

      <UiFormRowMonth
        v-model="formData.acceptancePlannedMonth"
        :required="true"
        label="検収予定月"
        tooltip="検収予定月を入力"
        placeholder="例: 2023/11"
        class="lg:border-r border-b lg:border-l"
      />

      <UiFormRowCheckbox
        v-model="formData.isInventory"
        label="在庫用オーダーフラグ"
        tooltip="在庫用かどうかを示します"
        class="lg:border-r border-t border-b"
        :disabled="!isNewPage"
      />

      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn color="gray" @click="emit('cancel')">キャンセル</v-btn>
        <v-btn color="primaryDark" type="submit">
          {{ isNewPage ? '登録' : '更新' }}
        </v-btn>
      </div>
    </div>
  </form>
</template>
