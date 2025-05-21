<script setup lang="ts">
// 検索フォームのためのデータ
const department = ref('')
const projectName = ref('')
const siteId = ref('')
const orderId = ref('')
const client = ref('')
const workName = ref('')
const amountMin = ref('')
const amountMax = ref('')
const dueDate = ref('')
const invoiceType = ref('着手金') // デフォルト値を設定
const remarks = ref('')

// 部門のオプション例
const departmentOptions = ['営業部', '技術部', '管理部', '総務部']
const invoiceTypeOptions = ['着手金', '中間金', '完了金', 'その他']

// 検索実行関数
const executeSearch = () => {
  // 検索処理を実装
  console.log('検索実行', {
    department: department.value,
    projectName: projectName.value,
    siteId: siteId.value,
    orderId: orderId.value,
    client: client.value,
    workName: workName.value,
    amountRange: [amountMin.value, amountMax.value],
    dueDate: dueDate.value,
    invoiceType: invoiceType.value,
    remarks: remarks.value,
  })
}

// 入力リセット関数
const resetForm = () => {
  department.value = ''
  projectName.value = ''
  siteId.value = ''
  orderId.value = ''
  client.value = ''
  workName.value = ''
  amountMin.value = ''
  amountMax.value = ''
  dueDate.value = ''
  invoiceType.value = '着手金'
  remarks.value = ''
}

const tab = ref(0)
const onClickTransactionRegisterNewCreate = () => {
  // 入出金情報登録ページへ遷移
  navigateTo({ path: '/transactions/new' })
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <v-tabs
          v-model="tab"
          color="primary"
          background-color="white"
          class="rounded-lg shadow-sm"
        >
          <v-tab>入金情報</v-tab>
          <v-tab>支払情報</v-tab>
        </v-tabs>
      </div>

      <!-- 入出金情報の登録ボタン -->
      <div>
        <v-btn color="primary" @click="onClickTransactionRegisterNewCreate">
          入出金情報登録
          <v-icon class="ml-2">mdi-plus</v-icon>
        </v-btn>
      </div>
    </div>

    <v-form @submit.prevent="executeSearch">
      <v-row dense>
        <!-- 部門 -->
        <v-col cols="12" md="4">
          <UiFormSelect
            v-model="department"
            label="部門"
            tooltip="部門を選択してください"
            :items="departmentOptions"
          />
        </v-col>

        <!-- P/J名 -->
        <v-col cols="12" md="8">
          <UiFormTextField
            v-model="projectName"
            label="P/J名"
            tooltip="プロジェクト名を入力してください"
            maxlength="50"
          />
        </v-col>

        <!-- サイトID -->
        <v-col cols="12" md="4">
          <UiFormTextField
            v-model="siteId"
            label="サイトID"
            tooltip="サイトIDを入力してください"
            maxlength="30"
          />
        </v-col>

        <!-- オーダーID/物件ID -->
        <v-col cols="12" md="6">
          <UiFormTextField
            v-model="orderId"
            label="オーダーID/物件ID"
            tooltip="オーダーIDまたは物件IDを入力してください"
            maxlength="30"
          />
        </v-col>

        <!-- 取引先 -->
        <v-col cols="12" md="4">
          <UiFormTextField
            v-model="client"
            label="取引先"
            tooltip="取引先を選択してください"
          />
        </v-col>

        <!-- 工事名 -->
        <v-col cols="12" md="8">
          <UiFormTextField
            v-model="workName"
            label="工事名"
            tooltip="工事名を入力してください"
            maxlength="100"
          />
        </v-col>

        <!-- 金額範囲 -->
        <v-col cols="12" md="4">
          <UiFormAmountRange
            v-model:min-value="amountMin"
            v-model:max-value="amountMax"
            label="金額範囲"
            tooltip="金額範囲を入力してください"
          />
        </v-col>

        <!-- 入金予定日 -->
        <v-col cols="12" md="2">
          <UiFormDate
            v-model="dueDate"
            label="入金予定日"
            tooltip="入金予定日を選択してください"
          />
        </v-col>

        <!-- 請求の種別 -->
        <v-col cols="12" md="2">
          <UiFormSelect
            v-model="invoiceType"
            label="請求の種別"
            tooltip="請求の種別を選択してください"
            :items="invoiceTypeOptions"
          />
        </v-col>

        <!-- 備考 -->
        <v-col cols="12">
          <UiFormTextField
            v-model="remarks"
            label="備考"
            tooltip="備考を入力してください"
            rows="2"
          />
        </v-col>
      </v-row>
      <v-col class="flex justify-center">
        <v-btn color="primary" size="large" width="120" type="submit">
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
  </div>
</template>

<style scoped>
::v-deep {
  .v-input__details {
    display: none;
  }
}
</style>
