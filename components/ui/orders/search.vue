<script setup lang="ts">
const departmentOptions = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '営業部',
    value: '営業部',
  },
  {
    label: '技術部',
    value: '技術部',
  },
  {
    label: '管理部',
    value: '管理部',
  },
  {
    label: '総務部',
    value: '総務部',
  },
]
const constructionStatusOptions = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '工事前',
    value: '工事前',
  },
  {
    label: '工事中',
    value: '工事中',
  },
  {
    label: '完成',
    value: '完成',
  },
]

type searchConditions = {
  department: string
  projectName: string
  siteId: string
  orderId: string
  constructionName: string
  constructionStatus: string
  managerName: string
}

const searchConditions = defineModel<searchConditions>({
  default: {
    department: '',
    projectName: '',
    siteId: '',
    orderId: '',
    constructionName: '',
    constructionStatus: '',
    managerName: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.department = ''
  searchConditions.value.projectName = ''
  searchConditions.value.siteId = ''
  searchConditions.value.orderId = ''
  searchConditions.value.constructionName = ''
  searchConditions.value.constructionStatus = ''
  searchConditions.value.managerName = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 部門名/部門略称 -->
      <v-col cols="12" md="4">
        <UiFormSelect
          v-model="searchConditions.department"
          label="部門名/部門略称"
          tooltip="部門名または部門略称を選択してください"
          :items="departmentOptions"
        />
      </v-col>

      <!-- サイトID -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.siteId"
          label="サイトID"
          tooltip="サイトIDを入力してください"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.orderId"
          label="オーダーID/物件ID"
          tooltip="オーダーIDまたは物件IDを入力してください"
        />
      </v-col>

      <!-- プロジェクト名 -->
      <v-col cols="12" md="12">
        <UiFormTextField
          v-model="searchConditions.projectName"
          label="プロジェクト名"
          tooltip="プロジェクト名を入力してください"
        />
      </v-col>

      <!-- 工事名 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.constructionName"
          label="工事名"
          tooltip="工事名を入力してください"
        />
      </v-col>

      <!-- 工事の状態 -->
      <v-col cols="12" md="4">
        <UiFormSelect
          v-model="searchConditions.constructionStatus"
          label="工事の状態"
          tooltip="工事の状態を選択してください"
          :items="constructionStatusOptions"
        />
      </v-col>

      <!-- 担当者 -->
      <v-col cols="12" md="4">
        <UiFormTextField
          v-model="searchConditions.managerName"
          label="担当者"
          tooltip="担当者を入力してください"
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
