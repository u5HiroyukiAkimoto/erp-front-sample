<script setup lang="ts">
// 検索フォームのためのデータ
type searchConditions = {
  department: string
  projectName: string
  siteId: string
  orderId: string
  constructionName: string
  constructionStatus: string
  managerName: string
}

const searchConditions = ref<searchConditions>({
  department: '',
  projectName: '',
  siteId: '',
  orderId: '',
  constructionName: '',
  constructionStatus: '',
  managerName: '',
})

// 検索実行関数
const onSearch = () => {
  console.log('payload:', searchConditions.value)

  // 値があるものだけ抽出してクエリパラメータに変換
  const filtered = Object.entries(searchConditions.value)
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
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">オーダーID検索</p>
      </div>
    </div>

    <UiOrdersSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
