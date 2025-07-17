<script setup lang="ts">
import { STATUS_OPTIONS } from '@/constants/employees'
import type { EmployeeDisplayData } from '@/components/containers/employees/edit/types'
type Props = {
  employee?: EmployeeDisplayData
}

const props = withDefaults(defineProps<Props>(), {
  employee: () => ({
    id: 0,
    number: null,
    lastName: '',
    firstName: '',
    email: '',
    isActive: false,
    departments: [],
    roleGroup: null,
  }),
})
const { employee } = toRefs(props)

const emit = defineEmits(['toEditPage'])
const onClickToEditPage = () => {
  emit('toEditPage')
}

const roleLabel = computed(() => {
  return employee.value.roleGroup ? employee.value.roleGroup.name : '未設定'
})

const isActiveLabel = computed(() => {
  return (
    STATUS_OPTIONS.find((option) => option.value === employee.value.isActive)
      ?.label || '未設定'
  )
})
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="employee.lastName"
      label="姓"
      tooltip="姓を入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="employee.firstName"
      label="名"
      tooltip="名を選択"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="employee.number"
      label="社員番号"
      tooltip="社員番号を入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      v-model="employee.email"
      label="メールアドレス"
      tooltip="メールアドレスを入力"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplayChips
      :chips="employee.departments"
      label="所属部署"
      tooltip="所属部署を入力"
      class="lg:border-l lg:border-r border-t border-b"
    />

    <UiFormRowDisplay
      v-model="roleLabel"
      label="権限グループ"
      tooltip="権限グループを入力"
      class="lg:border-r border-t border-b"
    />

    <UiFormRowDisplay
      v-model="isActiveLabel"
      label="ログイン可否"
      tooltip="ログインができるかどうか"
      class="lg:border-l lg:border-r border-b"
    />

    <UiFormRowDisplay
      v-model="employee.remarks"
      label="備考"
      class="border-b lg:border-r"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
