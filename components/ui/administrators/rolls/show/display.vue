<script setup lang="ts">
import { ROLES_OPTIONS } from '@/constants/administrators/rolls/form'
import type { RollGroupData as RollGroupEditData } from '@/components/containers/administrators/rolls/edit/types'
// import {
//   DEPARTMENT_ID_OPTIONS,
//   AUTHORITY_GROUP_OPTIONS,
// } from '@/constants/users'

type Props = {
  items: RollGroupEditData
}

const props = withDefaults(defineProps<Props>(), {
  items: () => ({
    id: null,
    role: '',
    hasRole: [],
  }),
})
const { items } = toRefs(props)

const emit = defineEmits(['delete', 'toEditPage'])
const onClickToEditPage = () => {
  emit('toEditPage')
}

const hasRollLabels = computed(() => {
  if (!items.value.hasRole) return ''
  return items.value.hasRole
    .map((value) => {
      const selectedMethod = ROLES_OPTIONS.find(
        (option) => option.value === value
      )
      return selectedMethod ? selectedMethod.label : '-'
    })
    .filter((label) => label)
    .join(', ')
})
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="items.role"
      label="グループ名称"
      tooltip="グループ名称を入力"
      class="lg:border-l lg:border-r border-t"
    />
    <UiFormRowDisplay
      v-model="hasRollLabels"
      label="権限付与"
      tooltip="権限付与を入力"
      class="lg:border-l lg:border-r border-t"
    />
    <UiAdministratorsFormRollCheckbox
      v-model="items.hasRole"
      :required="true"
      :options="ROLES_OPTIONS"
      :is-editable="false"
      label="権限付与"
      tooltip="権限付与を選択"
      class="lg:col-span-2 border-b lg:border-r lg:border-l border-t"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-between">
      <v-btn color="error" @click="emit('delete')">
        <span class="text-white font-bold px-4">削除</span>
      </v-btn>
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
