<script setup lang="ts">
import type { AUTHORITY_GROUP_OPTIONS } from '@/constants/employees'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

type DepartmentOption = {
  value: number
  title: string
}

type Props = {
  roleGroupOptions: typeof AUTHORITY_GROUP_OPTIONS
  departmentOptions: DepartmentOption[]
}
const props = withDefaults(defineProps<Props>(), {
  departmentOptions: () => [],
})

const searchConditions = defineModel<SearchEmployees>({
  default: {
    departmentId: null,
    fullName: '',
    email: '',
    roleGroup: '',
    remark: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.departmentId = null
  searchConditions.value.fullName = ''
  searchConditions.value.email = ''
  searchConditions.value.roleGroup = ''
  searchConditions.value.remark = ''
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
        <UiFormSelect
          v-model="searchConditions.roleGroup"
          label="権限グループ"
          tooltip="権限グループを選択してください"
          :items="props.roleGroupOptions"
        />
      </v-col>

      <!-- 氏名 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.fullName"
          label="氏名"
          tooltip="氏名を入力してください"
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

      <!-- 備考 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.remark"
          label="備考"
          tooltip="備考を入力してください"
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
