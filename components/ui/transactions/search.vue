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
          <label class="text-gray text-sm">
            <span> 部門</span>
            <v-tooltip location="top" text="部門を選択してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>

            <v-select
              v-model="department"
              :items="departmentOptions"
              bg-color="white"
              variant="outlined"
              density="compact"
            />
          </label>
        </v-col>

        <!-- P/J名 -->
        <v-col cols="12" md="8">
          <label class="text-gray text-sm">
            <span>P/J名</span>
            <v-tooltip location="top" text="プロジェクト名を入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>

            <v-text-field
              v-model="projectName"
              bg-color="white"
              variant="outlined"
              maxlength="50"
              density="compact"
            />
          </label>
        </v-col>

        <!-- サイトID -->
        <v-col cols="12" md="4">
          <label class="text-gray text-sm">
            <span>サイトID</span>
            <v-tooltip location="top" text="サイトIDを入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>

            <v-text-field
              v-model="siteId"
              bg-color="white"
              variant="outlined"
              maxlength="30"
              density="compact"
            />
          </label>
        </v-col>

        <!-- オーダーID/物件ID -->
        <v-col cols="12" md="6">
          <label class="text-gray text-sm">
            <span>オーダーID/物件ID</span>
            <v-tooltip location="top" text="オーダーIDまたは物件IDを入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-text-field
              v-model="orderId"
              bg-color="white"
              variant="outlined"
              maxlength="30"
              density="compact"
            />
          </label>
        </v-col>

        <!-- 取引先 -->
        <v-col cols="12" md="4">
          <label class="text-gray text-sm">
            <span>取引先</span>
            <v-tooltip location="top" text="取引先を選択してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-text-field
              v-model="client"
              bg-color="white"
              variant="outlined"
              density="compact"
            />
          </label>
        </v-col>

        <!-- 工事名 -->
        <v-col cols="12" md="8">
          <label class="text-gray text-sm">
            <span>工事名</span>
            <v-tooltip location="top" text="工事名を入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-text-field
              v-model="workName"
              bg-color="white"
              variant="outlined"
              maxlength="100"
              density="compact"
            />
          </label>
        </v-col>

        <!-- 金額範囲 -->
        <v-col cols="12" md="4">
          <label class="text-gray text-sm">
            <span>金額範囲</span>
            <v-tooltip location="top" text="金額範囲を入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <div class="flex gap-2 items-center">
              <v-text-field
                v-model="amountMin"
                bg-color="white"
                variant="outlined"
                type="number"
                prefix="¥"
                density="compact"
              >
                <template #append>
                  <span>
                    円
                    <span class="ml-2">〜</span>
                  </span>
                </template>
              </v-text-field>
              <v-text-field
                v-model="amountMax"
                bg-color="white"
                variant="outlined"
                type="number"
                prefix="¥"
                density="compact"
              >
                <template #append>
                  <span>円</span>
                </template>
              </v-text-field>
            </div>
          </label>
        </v-col>

        <!-- 入金予定日 -->
        <v-col cols="12" md="2">
          <label class="text-gray text-sm">
            <span>入金予定日</span>
            <v-tooltip location="top" text="入金予定日を選択してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-date-input
              v-model="dueDate"
              bg-color="white"
              prepend-icon=""
              variant="outlined"
              density="compact"
              placeholder="YYYY/MM/DD"
            />
          </label>
        </v-col>

        <!-- 請求の種別 -->
        <v-col cols="12" md="2">
          <label class="text-gray text-sm">
            <span>請求の種別</span>
            <v-tooltip location="top" text="請求の種別を選択してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-select
              v-model="invoiceType"
              :items="invoiceTypeOptions"
              bg-color="white"
              variant="outlined"
              density="compact"
            />
          </label>
        </v-col>

        <!-- 備考 -->
        <v-col cols="12">
          <label class="text-gray text-sm">
            <span>備考</span>
            <v-tooltip location="top" text="備考を入力してください">
              <template #activator="{ props }">
                <font-awesome-icon
                  v-bind="props"
                  :icon="['fas', 'question-circle']"
                  class="text-gray-400 ml-1 hover:text-gray-600"
                />
              </template>
            </v-tooltip>
            <v-text-field
              v-model="remarks"
              bg-color="white"
              variant="outlined"
              rows="2"
              density="compact"
            />
          </label>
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
