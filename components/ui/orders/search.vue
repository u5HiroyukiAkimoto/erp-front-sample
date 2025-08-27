<script setup lang="ts">
import { CONSTRUCTION_STATUS_OPTIONS } from '@/constants/orders'
import type {
  SearchOrders,
  DepartmentOption,
} from '@/components/containers/orders/types/search'

type Props = {
  departmentOptions: DepartmentOption[]
}
const props = defineProps<Props>()

const searchConditions = defineModel<SearchOrders>({
  default: {
    code: '',
    name: '',
    siteId: '',
    projectName: '',
    departmentId: null,
    managerName: '',
    constructionStatus: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.departmentId = null
  searchConditions.value.projectName = ''
  searchConditions.value.siteId = ''
  searchConditions.value.code = ''
  searchConditions.value.name = ''
  searchConditions.value.constructionStatus = ''
  searchConditions.value.managerName = ''
}

const constructionStatusOptions = computed(() => [
  { label: '全て', value: '' },
  ...CONSTRUCTION_STATUS_OPTIONS,
])
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 部門名/部門略称 -->
      <v-col cols="12" md="2">
        <UiFormAutocomplete
          v-model="searchConditions.departmentId"
          label="所属部署"
          tooltip="所属部署を選択してください"
          :items="props.departmentOptions"
          placeholder="所属部署を選択"
        />
      </v-col>

      <!-- サイトID -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.siteId"
          label="サイトID"
          tooltip="サイトIDを入力してください"
          placeholder="サイトIDを入力"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.code"
          label="オーダーID/物件ID"
          tooltip="オーダーIDまたは物件IDを入力してください"
          placeholder="オーダーIDまたは物件IDを入力"
        />
      </v-col>

      <!-- プロジェクト名 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.projectName"
          label="プロジェクト名"
          tooltip="プロジェクト名を入力してください"
          placeholder="プロジェクト名を入力"
        />
      </v-col>

      <!-- 工事名 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.name"
          label="工事名"
          tooltip="工事名を入力してください"
          placeholder="工事名を入力"
        />
      </v-col>

      <!-- オーダーステータス -->
      <v-col cols="12" md="2">
        <UiFormSelect
          v-model="searchConditions.constructionStatus"
          label="オーダーステータス"
          tooltip="オーダーステータスを選択してください"
          :items="constructionStatusOptions"
          placeholder="オーダーステータスを選択"
        />
      </v-col>

      <!-- 担当者 -->
      <v-col cols="12" md="2">
        <UiFormTextField
          v-model="searchConditions.managerName"
          label="担当者"
          tooltip="担当者を入力してください"
          placeholder="担当者を入力"
        />
      </v-col>
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="grey-lighten-1" width="120" @click="resetForm">
        リセット
      </v-btn>
      <v-btn color="primaryDark" width="120" class="ml-4" type="submit">
        検索
      </v-btn>
    </v-col>
  </v-form>
</template>
