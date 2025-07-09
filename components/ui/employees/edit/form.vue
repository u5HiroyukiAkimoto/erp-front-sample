<script setup lang="ts">
import type {
  employeeEditData,
  DepartmentOption,
  RoleGroupOption,
} from '@/components/containers/employees/edit/types'

const formData = defineModel<employeeEditData>({
  default: {
    id: 0,
    number: null,
    lastName: '',
    firstName: '',
    email: '',
    isActive: true,
    departmentIds: null,
    roleGroupId: null,
  },
})

type Props = {
  departmentOptions?: DepartmentOption[]
  roleOptions?: RoleGroupOption[]
}

const props = withDefaults(defineProps<Props>(), {
  departmentOptions: () => [],
  roleOptions: () => [],
})

const emit = defineEmits(['submit', 'cancel'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'employees-new')

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.lastName"
        :required="true"
        readonly
        label="姓"
        tooltip="姓を入力"
        placeholder="例: 山田"
        class="lg:border-l lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.firstName"
        :required="true"
        label="名"
        tooltip="名を入力"
        placeholder="例: 太郎"
        class="lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.number"
        :required="true"
        label="社員番号"
        tooltip="社員番号を入力"
        placeholder="例: user123"
        class="lg:border-l lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.email"
        :required="true"
        label="メールアドレス"
        tooltip="メールアドレスを入力"
        placeholder="例: yamada@example.com"
        class="lg:border-r border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.departmentIds"
        :required="true"
        label="所属部署"
        tooltip="所属部署を選択"
        :items="props.departmentOptions"
        :multiple="true"
        class="lg:border-l lg:border-r border-t border-b"
      />

      <UiFormRowAutocomplete
        v-model="formData.roleGroupId"
        :required="true"
        label="権限グループ"
        tooltip="権限グループを選択してください"
        :items="props.roleOptions"
        class="lg:border-r border-t border-b"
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
