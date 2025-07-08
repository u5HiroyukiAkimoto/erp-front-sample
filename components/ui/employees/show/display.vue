<script setup lang="ts">
import type { UserData as UsersEditData } from '@/components/containers/employees/edit/types'
import {
  DEPARTMENT_ID_OPTIONS,
  AUTHORITY_GROUP_OPTIONS,
} from '@/constants/employees'

type Props = {
  items: UsersEditData
}

const props = withDefaults(defineProps<Props>(), {
  items: () => ({
    id: null,
    lastName: '',
    firstName: '',
    userNumber: '',
    email: '',
    departmentName: null,
    departmentNumber: null,
    authorityGroup: null,
  }),
})
const { items } = toRefs(props)

const departmentIdLabel = computed(() => {
  const status = DEPARTMENT_ID_OPTIONS.find(
    (option) => option.value === items.value.departmentName
  )
  return status ? status.label : '不明'
})
const authorityGroupIdLabel = computed(() => {
  const status = AUTHORITY_GROUP_OPTIONS.find(
    (option) => option.value === items.value.authorityGroup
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
      v-model="items.lastName"
      label="姓"
      tooltip="姓を入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :value="items.firstName"
      label="名"
      tooltip="名を選択"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="items.userNumber"
      label="社員番号"
      tooltip="社員番号を入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="items.email"
      label="メールアドレス"
      tooltip="メールアドレスを入力"
      class="lg:border-r border-t lg:border-b"
    />

    <UiFormRowDisplay
      v-model="departmentIdLabel"
      label="所属部署"
      tooltip="所属部署を入力"
      class="lg:border-l lg:border-r border-t border-b"
    />

    <UiFormRowDisplay
      v-model="items.email"
      label="所属部署コード"
      tooltip="所属部署コードを入力"
      class="lg:border-l lg:border-r border-t border-b"
    />

    <UiFormRowDisplay
      v-model="authorityGroupIdLabel"
      label="権限グループ"
      tooltip="権限グループを入力"
      class="lg:border-l lg:border-r border-t border-b"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
