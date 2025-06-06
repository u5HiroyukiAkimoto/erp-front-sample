<script setup lang="ts">
// 検索フォームのためのデータ
type searchConditions = {
  tab: 'all' | 'credit' | 'debits'
  branchName: string
  department: string
  projectName: string
  siteId: string
  orderId: string
  orderName: string
  workName: string
  customerName: string
  dueDate: string
  categoryName: string
  isSbRelated: string
  debitsDate: string
  amountMin: string
  amountMax: string
  invoiceType: string
  remarks: string
}

const searchConditions = ref<searchConditions>({
  tab: 'all',
  branchName: '',
  department: '',
  projectName: '',
  siteId: '',
  orderId: '',
  orderName: '',
  workName: '',
  customerName: '',
  dueDate: '',
  categoryName: '',
  isSbRelated: '',
  debitsDate: '',
  amountMin: '',
  amountMax: '',
  invoiceType: '',
  remarks: '',
})

// 検索実行関数
const executeSearch = () => {
  const baseData = {
    branchName: searchConditions.value.branchName,
    department: searchConditions.value.department,
    projectName: searchConditions.value.projectName,
    siteId: searchConditions.value.siteId,
    orderId: searchConditions.value.orderId,
    workName: searchConditions.value.workName,
    categoryName: searchConditions.value.categoryName,
    dueDate: searchConditions.value.dueDate,
    isSbRelated: searchConditions.value.isSbRelated,
    amountRange: [
      searchConditions.value.amountMin,
      searchConditions.value.amountMax,
    ],
    remarks: searchConditions.value.remarks,
  }

  let tabSpecificData = {}

  if (searchConditions.value.tab === 'credit') {
    tabSpecificData = {
      customerName: searchConditions.value.customerName,
    }
  } else if (searchConditions.value.tab === 'debits') {
    tabSpecificData = {
      orderName: searchConditions.value.orderName,
      debitsDate: searchConditions.value.debitsDate,
      invoiceType: searchConditions.value.invoiceType,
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
  searchConditions.value.branchName = ''
  searchConditions.value.department = ''
  searchConditions.value.projectName = ''
  searchConditions.value.siteId = ''
  searchConditions.value.orderId = ''
  searchConditions.value.orderName = ''
  searchConditions.value.workName = ''
  searchConditions.value.customerName = ''
  searchConditions.value.dueDate = ''
  searchConditions.value.categoryName = ''
  searchConditions.value.isSbRelated = ''
  searchConditions.value.debitsDate = ''
  searchConditions.value.amountMin = ''
  searchConditions.value.amountMax = ''
  searchConditions.value.invoiceType = ''
  searchConditions.value.remarks = ''
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <v-tabs
          v-model="searchConditions.tab"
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
      <UiTransactionsSearchFormFields v-model="searchConditions" />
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
