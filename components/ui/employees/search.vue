<script setup lang="ts">
import type {
  SearchEmployees,
  RoleGroupOption,
  DepartmentOption,
} from '@/components/containers/employees/types/search'

type Props = {
  roleGroupOptions: RoleGroupOption[]
  departmentOptions: DepartmentOption[]
}
const props = withDefaults(defineProps<Props>(), {
  departmentOptions: () => [],
})

const searchConditions = defineModel<SearchEmployees>({
  default: {
    departmentId: null,
    lastName: '',
    firstName: '',
    email: '',
    roleId: null,
    remarks: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.departmentId = null
  searchConditions.value.lastName = ''
  searchConditions.value.firstName = ''
  searchConditions.value.email = ''
  searchConditions.value.roleId = null
  searchConditions.value.remarks = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 所属部署 -->
      <v-col cols="12" md="2">
        <UiFormAutocomplete
          v-model="searchConditions.departmentId"
          label="所属部署"
          tooltip="所属部署を選択してください"
          :items="props.departmentOptions"
          placeholder="所属部署を選択"
        />
      </v-col>

      <!-- 権限グループ -->
      <v-col cols="12" md="2">
        <UiFormAutocomplete
          v-model="searchConditions.roleId"
          label="権限グループ"
          tooltip="権限グループを選択してください"
          :items="props.departmentOptions"
          placeholder="権限グループを選択"
        />
      </v-col>

      <!-- 姓 -->
      <v-col cols="12" md="2">
        <UiFormTextField
          v-model="searchConditions.lastName"
          label="姓"
          tooltip="姓を入力してください"
          placeholder="姓を入力"
        />
      </v-col>

      <!-- 名 -->
      <v-col cols="12" md="2">
        <UiFormTextField
          v-model="searchConditions.firstName"
          label="名"
          tooltip="名を入力してください"
          placeholder="名を入力"
        />
      </v-col>

      <!-- メールアドレス -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.email"
          label="メールアドレス"
          tooltip="メールアドレスを入力してください"
          placeholder="メールアドレスを入力"
        />
      </v-col>

      <!-- 備考 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.remarks"
          label="備考"
          tooltip="備考を入力してください"
          placeholder="備考を入力"
        />
      </v-col>
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="grey-lighten-1" size="large" width="120" @click="resetForm">
        リセット
      </v-btn>
      <v-btn
        color="primaryDark"
        size="large"
        width="120"
        type="submit"
        class="ml-4"
      >
        検索
      </v-btn>
    </v-col>
  </v-form>
</template>
