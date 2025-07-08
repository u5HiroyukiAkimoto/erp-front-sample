<script setup lang="ts">
import { AUTHORITY_GROUP_OPTIONS } from '@/constants/employees/'
import type {
  UserData as UsersEditData,
  departmentOption,
} from '@/components/containers/employees/edit/types'

const formData = defineModel<UsersEditData>({
  default: {
    lastName: '',
    firstName: '',
    userNumber: '',
    email: '',
    departmentName: null,
    departmentNumber: null,
    authorityGroup: null,
  },
})

type Props = {
  departments?: departmentOption[]
}

const props = withDefaults(defineProps<Props>(), {
  departments: () => [],
})

const emit = defineEmits(['submit', 'cancel'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'users-new')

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
        v-model="formData.userNumber"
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
        v-model="formData.departmentName"
        :required="true"
        label="所属部署"
        tooltip="所属部署を選択"
        :items="props.departments"
        class="lg:border-l lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.departmentNumber"
        :required="true"
        readonly
        label="所属部署コード"
        tooltip="所属部署コードを入力"
        class="lg:border-b lg:border-r border-t"
      />

      <UiFormRowSelect
        v-model="formData.authorityGroup"
        :required="true"
        label="権限グループ"
        tooltip="権限グループを選択してください"
        :items="AUTHORITY_GROUP_OPTIONS"
        class="lg:border-l lg:border-r border-t border-b"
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
