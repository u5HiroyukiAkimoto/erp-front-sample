<script setup lang="ts">
import type { DEPARTMENT_OPTIONS } from '@/constants/users'
import type { SearchUsers } from '@/components/containers/users/types/search'

type Props = {
  departmentOptions: typeof DEPARTMENT_OPTIONS
}
const props = defineProps<Props>()

const searchConditions = defineModel<SearchUsers>({
  default: {
    number: '',
    lastName: '',
    firstName: '',
    email: '',
    departmentId: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.number = ''
  searchConditions.value.lastName = ''
  searchConditions.value.firstName = ''
  searchConditions.value.email = ''
  searchConditions.value.departmentId = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 部門名/部門略称 -->
      <v-col cols="12" md="2">
        <UiFormSelect
          v-model="searchConditions.departmentId"
          label="部門名/部門略称"
          tooltip="部門名または部門略称を選択してください"
          :items="props.departmentOptions"
        />
      </v-col>

      <!-- 社員番号 -->
      <v-col cols="12" md="2">
        <UiFormTextField
          v-model="searchConditions.number"
          label="社員番号"
          tooltip="社員番号を入力してください"
        />
      </v-col>

      <!-- 姓 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.lastName"
          label="姓"
          tooltip="姓を入力してください"
        />
      </v-col>

      <!-- 名 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.firstName"
          label="名"
          tooltip="名を入力してください"
        />
      </v-col>

      <!-- メールアドレス -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.email"
          label="メールアドレス"
          tooltip="メールアドレスを入力してください"
        />
      </v-col>
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="primaryDark" size="large" width="120" type="submit">
        検索
      </v-btn>
      <v-btn
        color="grey-lighten-1"
        size="large"
        width="120"
        class="ml-4"
        @click="resetForm"
      >
        リセット
      </v-btn>
    </v-col>
  </v-form>
</template>
