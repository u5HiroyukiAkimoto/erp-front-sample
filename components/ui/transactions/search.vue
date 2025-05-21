<script setup lang="ts">
import { ref } from 'vue'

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

// 部門のオプション例（実際のデータに合わせて調整してください）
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
  // ここで親コンポーネントにイベント発信や検索ロジックを実装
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
</script>

<template>
  <div class="search-form">
    <v-card>
      <v-card-title class="text-h5 font-weight-bold"> 取引検索 </v-card-title>
      <v-card-text>
        <v-row>
          <!-- 部門 -->
          <v-col cols="12" md="6">
            <label>
              <span>部門</span>
              <v-select
                v-model="department"
                :items="departmentOptions"
                variant="outlined"
                clearable
                hint="最大50文字入力可能です"
              />
            </label>
          </v-col>

          <!-- P/J名 -->
          <v-col cols="12" md="6">
            <label>
              <span>P/J名</span>
              <v-text-field
                v-model="projectName"
                variant="outlined"
                clearable
                maxlength="50"
                hint="最大50文字入力可能です"
              />
            </label>
          </v-col>

          <!-- サイトID -->
          <v-col cols="12" md="6">
            <label>
              <span>サイトID</span>
              <v-text-field
                v-model="siteId"
                variant="outlined"
                clearable
                maxlength="30"
                hint="部分一致で検索できます"
              />
            </label>
          </v-col>

          <!-- オーダーID/論件ID -->
          <v-col cols="12" md="6">
            <label>
              <span>オーダーID/論件ID</span>
              <v-text-field
                v-model="orderId"
                variant="outlined"
                clearable
                maxlength="30"
                hint="部分一致で検索できます"
              />
            </label>
          </v-col>

          <!-- 取引先 -->
          <v-col cols="12" md="6">
            <label>
              <span>取引先</span>
              <v-text-field
                v-model="client"
                variant="outlined"
                clearable
                hint="テキスト入力で候補を出します"
              />
            </label>
          </v-col>

          <!-- 工事名 -->
          <v-col cols="12" md="6">
            <label>
              <span>工事名</span>
              <v-text-field
                v-model="workName"
                variant="outlined"
                clearable
                maxlength="100"
                hint="テキスト入力部分一致で検索できます"
              />
            </label>
          </v-col>

          <!-- 金額範囲 -->
          <v-col cols="12" md="6">
            <label>
              <span>金額範囲</span>
              <div class="d-flex justify-center gap-2 align-center">
                <v-text-field
                  v-model="amountMin"
                  variant="outlined"
                  type="number"
                  clearable
                  prefix="¥"
                  hint="金額下限"
                />円

                <span class="text-center">〜</span>
                <v-text-field
                  v-model="amountMax"
                  variant="outlined"
                  type="number"
                  clearable
                  prefix="¥"
                  hint="金額上限"
                />円
              </div>
            </label>
          </v-col>

          <!-- 入金予定日 -->
          <v-col cols="12" md="2">
            <label>
              <span>入金予定日</span>
              <v-text-field
                v-model="dueDate"
                variant="outlined"
                type="date"
                clearable
                hint="YYYY/MM/DD形式"
              />
            </label>
          </v-col>

          <!-- 請求の種別 -->
          <v-col cols="12" md="2">
            <label>
              <span>請求の種別</span>
              <v-select
                v-model="invoiceType"
                :items="invoiceTypeOptions"
                variant="outlined"
                clearable
              />
            </label>
          </v-col>

          <!-- 備考 -->
          <v-col cols="12">
            <label>
              <span>備考</span>
              <v-text-field
                v-model="remarks"
                variant="outlined"
                clearable
                hint="備考欄に入力したテキストと部分一致で検索ができます"
                rows="2"
              />
            </label>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions class="justify-center pb-6">
        <v-btn color="primary" size="large" width="200" @click="executeSearch">
          検索
        </v-btn>
        <v-btn
          color="grey-lighten-1"
          size="large"
          width="200"
          class="ml-4"
          @click="resetForm"
        >
          リセット
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<!-- <style scoped>
/*  OK */
::v-deep {
  .v-card-title {
    @apply text-h5 font-weight-bold;
  }
}
/* NG */
.search-form {
  max-width: 800px;
  margin: 0 auto;
}
</style> -->
