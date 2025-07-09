<script setup lang="ts">
import { ROLES_OPTIONS } from '@/constants/administrators/rolls/form'
import type { RollGroupData as RollGroupEditData } from '@/components/containers/administrators/rolls/edit/types'
const formData = defineModel<RollGroupEditData>({
  default: {
    id: null,
    role: '',
    hasRole: [],
  },
})

// type Props = {
//   departments?: departmentOption[]
// }

// const props = withDefaults(defineProps<Props>(), {
//   departments: () => [],
// })

const emit = defineEmits(['submit', 'cancel'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'administrators-rolls-new')

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.role"
        :required="true"
        readonly
        label="グループ名称"
        tooltip="グループ名称を入力"
        placeholder="例: 権限グループ1"
        class="lg:border-l lg:border-r border-t"
      />

      <UiAdministratorsFormRollCheckbox
        v-model="formData.hasRole"
        :required="true"
        :options="ROLES_OPTIONS"
        label="権限付与"
        tooltip="権限付与を選択"
        class="lg:col-span-2 border-b lg:border-r lg:border-l border-t"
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
