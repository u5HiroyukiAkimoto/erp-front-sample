<script setup lang="ts">
const departmentOptions = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '営業部',
    value: '営業部',
  },
  {
    label: '技術部',
    value: '技術部',
  },
  {
    label: '管理部',
    value: '管理部',
  },
  {
    label: '総務部',
    value: '総務部',
  },
]

const constructionStatusOptions = [
  {
    label: '工事前',
    value: '工事前',
  },
  {
    label: '工事中',
    value: '工事中',
  },
  {
    label: '完成',
    value: '完成',
  },
]

const isSbRelatedTypeOptions = [
  {
    label: '全て',
    value: null,
  },
  {
    label: 'SB関連工事',
    value: true,
  },
  {
    label: 'SB非関連工事',
    value: false,
  },
]

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// 後に削除される型宣言
export type Item = {
  orderId: string
  department: string
  siteId: string
  projectId: string
  projectName: string
  constructionName: string
  constructionStatus: string
  managerName: string
  isSbRelated: boolean | null
}
const formData = defineModel<Item>({
  default: {
    orderId: '',
    department: '',
    siteId: '',
    projectId: '',
    projectName: '',
    constructionName: '',
    constructionStatus: '',
    managerName: '',
    isSbRelated: null,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'order-new')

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
        v-model="formData.siteId"
        :required="isEditable"
        :is-editable
        label="サイトID"
        tooltip="サイトIDを入力"
        placeholder="例: 123456"
        class="lg:border-r lg:border-l border-t"
      />

      <UiFormRowSelect
        v-model="formData.department"
        :required="isEditable"
        :is-editable
        label="部門名/部門略称"
        tooltip="部門名または部門略称を選択してください"
        :items="departmentOptions"
        class="lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.projectId"
        :required="isEditable"
        :is-editable
        label="プロジェクトID"
        tooltip="プロジェクトIDを入力"
        placeholder="例: 123456"
        class="lg:border-r lg:border-l border-t"
      />

      <UiFormRowTextField
        v-model="formData.projectName"
        :required="isEditable"
        :is-editable
        label="プロジェクト名"
        tooltip="プロジェクトIDを入力すると表示されます"
        placeholder="例: プロジェクト XXX"
        class="lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.constructionName"
        :is-editable
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: 〇〇工事"
        class="lg:border-r lg:border-l border-t"
      />

      <UiFormRowRadio
        v-model="formData.constructionStatus"
        :required="isEditable"
        label="工事の状態"
        tooltip="工事の状態を選択"
        :options="constructionStatusOptions"
        class="lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.managerName"
        :required="isEditable"
        :is-editable
        label="担当者"
        tooltip="担当者（社員）を入力"
        placeholder="例: 田中太郎"
        class="lg:border-r lg:border-l border-t lg:border-b"
      />

      <UiFormRowSelect
        v-model="formData.isSbRelated"
        :required="isEditable"
        :is-editable
        label="SB関連工事か否か"
        tooltip="SB関連工事か否かを選択してください"
        :items="isSbRelatedTypeOptions"
        class="lg:border-r border-t border-b"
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
