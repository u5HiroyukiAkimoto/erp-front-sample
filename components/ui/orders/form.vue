<script setup lang="ts">
type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// const creditStore = useCreditStore()
// const { formData } = storeToRefs(creditStore)

// 後に削除される型宣言
export type Item = {
  projectCode: string
  orderId: string
  siteId: string
  projectName: string
  constructionName: string
}
const formData = defineModel<Item>({
  default: {
    projectCode: '',
    orderId: '',
    projectName: '',
    siteId: '',
    constructionName: '',
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-credit-new')

// dummy
const orderItems = [
  { value: 'order123', title: 'order123' },
  { value: 'order456', title: 'order456' },
]

const onClickToEditPage = () => {
  emit('toEditPage')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowAutocomplete
        v-model="formData.orderId"
        :required="isEditable"
        :is-editable
        label="オーダーID"
        tooltip="オーダー名を選択または入力"
        placeholder="例: order123"
        :items="orderItems"
        class="lg:border-l lg:border-r border-t"
      />
    </div>
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.projectCode"
        :required="isEditable"
        :is-editable
        label="プロジェクトコード"
        tooltip="プロジェクトコードを入力"
        placeholder="例: 123456"
        class="border-b lg:border-r lg:border-l border-t"
      />

      <UiFormRowTextField
        v-model="formData.projectName"
        :required="isEditable"
        :is-editable
        label="プロジェクト名"
        tooltip="プロジェクトコードを入力すると表示されます"
        placeholder="例: プロジェクト XXX"
        class="border-b lg:border-r lg:border-t"
      />

      <UiFormRowTextField
        v-model="formData.siteId"
        :required="isEditable"
        :is-editable
        label="サイトID"
        tooltip="サイトIDを入力"
        placeholder="例: 123456"
        class="border-b lg:border-r lg:border-l lg:border-b"
      />

      <UiFormRowTextField
        v-model="formData.constructionName"
        :is-editable
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: 〇〇工事"
        class="border-b lg:border-r border-b"
      />

      <div
        class="lg:col-span-2 flex gap-10 my-10"
        :class="isEditable ? 'justify-center' : 'justify-between'"
      >
        <template v-if="isEditable">
          <v-btn color="gray" @click="emit('cancel')">キャンセル</v-btn>
          <v-btn color="primaryDark" type="submit">{{
            isNewPage ? '登録' : '更新'
          }}</v-btn>
        </template>
        <template v-else>
          <v-btn color="error" @click="emit('delete')">
            <span class="text-white font-bold px-4">削除</span>
          </v-btn>
          <v-btn color="primaryDark" @click="onClickToEditPage">
            <span class="font-bold px-4">編集</span>
          </v-btn>
        </template>
      </div>
    </div>
  </form>
</template>
