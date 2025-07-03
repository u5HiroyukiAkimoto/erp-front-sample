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
const formData = defineModel<Item>({
  default: {
    number: '',
    lastName: '',
    firstName: '',
    email: '',
    departmentId: '',
  },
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
        v-model="formData.number"
        :required="true"
        label="ユーザーID"
        tooltip="ユーザーIDを入力"
        placeholder="例: order123"
        class="lg:border-l lg:border-r border-t"
      />

      <UiFormRowRadio
        v-model="formData.departmentId"
        :required="true"
        label="部署ID"
        tooltip="部署IDを選択"
        :options="DEPARTMENT_ID_OPTIONS"
        class="lg:border-r border-t"
      />

      <UiFormRowTextField
        v-model="formData.lastName"
        :required="true"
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
        class="lg:border-r border-t lg:border-b"
      />

      <UiFormRowTextField
        v-model="formData.email"
        :required="true"
        label="メールアドレス"
        tooltip="メールアドレスを入力"
        placeholder="例: yamada@example.com"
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
