<script setup lang="ts">
import { DEPARTMENT_ID_OPTIONS } from '@/constants/users'

// 後に削除される型宣言
export type Item = {
  number: number
  lastName: string
  firstName: string
  email: string
  departmentId: number
}

type Props = {
  items: Item
}

const props = withDefaults(defineProps<Props>(), {
  items: () => ({
    number: 0,
    lastName: '',
    firstName: '',
    email: '',
    departmentId: 0,
  }),
})
const { items } = toRefs(props)

const departmentIdLabel = computed(() => {
  const status = DEPARTMENT_ID_OPTIONS.find(
    (option) => option.value === items.value.departmentId
  )
  return status ? status.label : '不明'
})

const emit = defineEmits(['toEditPage'])
const onClickToEditPage = () => {
  emit('toEditPage')
}
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="items.number"
      label="ユーザーID"
      tooltip="ユーザーIDを入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="departmentIdLabel"
      label="部署ID"
      tooltip="部署IDを選択"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="items.lastName"
      label="姓"
      tooltip="姓を入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="items.firstName"
      label="名"
      tooltip="名を入力"
      class="lg:border-r border-t lg:border-b"
    />

    <UiFormRowDisplay
      v-model="items.email"
      label="メールアドレス"
      tooltip="メールアドレスを入力"
      class="lg:border-l lg:border-r border-t border-b"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
