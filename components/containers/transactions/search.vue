<script setup lang="ts">
// 検索フォームのためのデータ
const branchName = ref('')
const department = ref('')
const projectName = ref('')
const siteId = ref('')
const orderId = ref('')
const orderName = ref('')
const workName = ref('')
const customerName = ref('')
const dueDate = ref('')
const dueMonth = ref('')
const categoryName = ref('')
const isSbRelated = ref('')
const debitsDate = ref('')
const amountMin = ref('')
const amountMax = ref('')
const invoiceType = ref('') // デフォルト値を設定
const remarks = ref('')

// 部門のオプション例
const departmentOptions = ['営業部', '技術部', '管理部', '総務部']
const invoiceTypeOptions = ['', '着手金', '中間金', '完了金', 'その他']
const isSbRelatedTypeOptions = ['', 'SB関連工事']

// 検索実行関数
const executeSearch = () => {
  const baseData = {
    branchName: branchName.value,
    department: department.value,
    projectName: projectName.value,
    siteId: siteId.value,
    orderId: orderId.value,
    workName: workName.value,
    categoryName: categoryName.value,
    amountRange: [amountMin.value, amountMax.value],
    remarks: remarks.value,
  }

  let tabSpecificData = {}

  if (tab.value === 'credit') {
    tabSpecificData = {
      customerName: customerName.value,
      dueDate: dueDate.value,
    }
  } else if (tab.value === 'debits') {
    tabSpecificData = {
      orderName: orderName.value,
      debitsDate: debitsDate.value,
      invoiceType: invoiceType.value,
    }
  } else if (tab.value === 'all') {
    tabSpecificData = {
      customerName: customerName.value,
      orderName: orderName.value,
      dueDate: dueDate.value,
      dueMonth: dueMonth.value,
      debitsDate: debitsDate.value,
      invoiceType: invoiceType.value,
      isSbRelated: isSbRelated.value,
    }
  }

  const searchData = {
    ...baseData,
    ...tabSpecificData,
  }

  console.log('検索条件:', searchData)

  // 値があるものだけ抽出してクエリパラメータに変換
  const filtered = Object.entries(searchData)
    .filter((entry) => {
      const val = entry[1]
      return val !== '' && val !== null && val !== undefined
    })
    .reduce<Record<string, string>>((acc, [key, val]) => {
      acc[key] = String(val)
      return acc
    }, {})

  const queryParams = new URLSearchParams(filtered).toString()

  console.log('検索条件用パラメーター:', queryParams)
}

// 入力リセット関数
const resetForm = () => {
  branchName.value = ''
  department.value = ''
  projectName.value = ''
  siteId.value = ''
  orderId.value = ''
  orderName.value = ''
  workName.value = ''
  customerName.value = ''
  dueDate.value = ''
  dueMonth.value = ''
  categoryName.value = ''
  isSbRelated.value = ''
  debitsDate.value = ''
  amountMin.value = ''
  amountMax.value = ''
  invoiceType.value = ''
  remarks.value = ''
}

const tab = ref<'all' | 'credit' | 'debits'>('all')
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <v-tabs
          v-model="tab"
          color="primaryDark"
          background-color="white"
          class="rounded-lg shadow-sm"
        >
          <v-tab :value="'all'">入出金情報</v-tab>
          <v-tab :value="'credit'">入金情報</v-tab>
          <v-tab :value="'debits'">出金情報</v-tab>
        </v-tabs>
      </div>
    </div>

    <v-form @submit.prevent="executeSearch">
      <v-row dense>
        <!-- 支社名/支店名 -->
        <v-col cols="12" md="5">
          <UiFormTextField
            v-model="branchName"
            label="支社名/支店名"
            tooltip="支社名または支店名を入力してください"
          />
        </v-col>

        <!-- 部門名/部門略称 -->
        <v-col cols="12" md="2">
          <UiFormSelect
            v-model="department"
            label="部門名/部門略称"
            tooltip="部門名または部門略称を選択してください"
            :items="departmentOptions"
          />
        </v-col>

        <!-- プロジェクト名 -->
        <v-col cols="12" md="5">
          <UiFormTextField
            v-model="projectName"
            label="プロジェクト名"
            tooltip="プロジェクト名を入力してください"
          />
        </v-col>

        <!-- サイトID -->
        <v-col cols="12" md="3">
          <UiFormTextField
            v-model="siteId"
            label="サイトID"
            tooltip="サイトIDを入力してください"
          />
        </v-col>

        <!-- オーダーID/物件ID -->
        <v-col cols="12" md="3">
          <UiFormTextField
            v-model="orderId"
            label="オーダーID/物件ID"
            tooltip="オーダーIDまたは物件IDを入力してください"
          />
        </v-col>

        <!-- 工事名 -->
        <v-col cols="12" md="6">
          <UiFormTextField
            v-model="workName"
            label="工事名"
            tooltip="工事名を入力してください"
          />
        </v-col>

        <!-- 科目名 -->
        <v-col cols="12" md="5">
          <UiFormTextField
            v-model="categoryName"
            label="科目名"
            tooltip="科目名を入力してください"
          />
        </v-col>

        <!-- 顧客名 -->
        <template v-if="tab === 'credit'">
          <v-col cols="12" md="5">
            <UiFormTextField
              v-model="customerName"
              label="顧客名"
              tooltip="顧客名を入力してください"
            />
          </v-col>

          <!-- 計上日（計上月） -->
          <v-col cols="12" md="4">
            <UiFormDate
              v-model="dueDate"
              label="計上日（計上月）"
              tooltip="計上日（計上月）を選択してください"
            />
          </v-col>
        </template>

        <!-- 計上月 -->
        <template v-if="tab === 'all'">
          <v-col cols="12" md="4">
            <UiFormDate
              v-model="dueMonth"
              label="計上月"
              tooltip="計上月を選択してください"
            />
          </v-col>
        </template>

        <!-- 金額範囲 -->
        <v-col cols="12" md="4">
          <UiFormAmountRange
            v-model:min-value="amountMin"
            v-model:max-value="amountMax"
            label="金額範囲"
            tooltip="金額範囲を入力してください"
          />
        </v-col>

        <!-- 支払先名 -->
        <template v-if="tab === 'debits'">
          <v-col cols="12" md="6">
            <UiFormTextField
              v-model="orderName"
              label="支払先名"
              tooltip="支払先名を入力してください"
            />
          </v-col>

          <!-- 支払予定日 -->
          <v-col cols="12" md="3">
            <UiFormDate
              v-model="debitsDate"
              label="支払予定日"
              tooltip="支払予定日を選択してください"
            />
          </v-col>

          <!-- 支払方法 -->
          <v-col cols="12" md="3">
            <UiFormSelect
              v-model="invoiceType"
              label="支払方法"
              tooltip="支払方法を選択してください"
              :items="invoiceTypeOptions"
            />
          </v-col>
        </template>

        <!-- SB関連工事か否か -->
        <template v-if="tab === 'all'">
          <v-col cols="12" md="3">
            <UiFormSelect
              v-model="isSbRelated"
              label="SB関連工事か否か"
              tooltip="SB関連工事か否かを選択してください"
              :items="isSbRelatedTypeOptions"
            />
          </v-col>
        </template>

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
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
