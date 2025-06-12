<script setup lang="ts">
type searchConditions = {
  projectCode: string
  orderId: string
  projectName: string
  workName: string
  amountMin: string
  amountMax: string
  creditsDate: string
}

const searchConditions = defineModel<searchConditions>({
  default: {
    projectCode: '',
    orderId: '',
    projectName: '',
    workName: '',
    amountMin: '',
    amountMax: '',
    creditsDate: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.projectCode = ''
  searchConditions.value.orderId = ''
  searchConditions.value.projectName = ''
  searchConditions.value.workName = ''
  searchConditions.value.amountMin = ''
  searchConditions.value.amountMax = ''
  searchConditions.value.creditsDate = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- プロジェクトコード -->
      <v-col cols="12" md="6">
        <UiFormTextField
          v-model="searchConditions.projectCode"
          label="プロジェクトコード"
          tooltip="プロジェクトコードを入力してください"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="6">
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
      <v-col cols="12" md="12">
        <UiFormTextField
          v-model="searchConditions.workName"
          label="工事名"
          tooltip="工事名を入力してください"
        />
      </v-col>

      <!-- 金額（税別） -->
      <v-col cols="12" md="5">
        <UiFormAmountRange
          v-model:min-value="searchConditions.amountMin"
          v-model:max-value="searchConditions.amountMax"
          label="金額（税別）"
          tooltip="金額（税別）を入力してください"
        />
      </v-col>

      <!-- 入金予定日 -->
      <v-col cols="12" md="3">
        <UiFormDate
          v-model="searchConditions.creditsDate"
          label="入金予定日"
          tooltip="入金予定日を選択してください"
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
