<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: 'CSVインポート',
    },
  ],
})

// タブ制御: 'credits' | 'debits'
const tab = ref<'credits' | 'debits'>('credits')
</script>

<template>
  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>

  <div class="mb-4">
    <UiTransactionsCsvCardOcrNotice />
  </div>

  <!-- タブで入金 / 出金 を切り替える -->
  <v-tabs
    v-model="tab"
    bg-color="gray-light"
    grow
    class="rounded-t-md"
    selected-class="isSelected"
  >
    <v-tab value="credits">入金</v-tab>
    <v-tab value="debits">出金</v-tab>
  </v-tabs>

  <div class="border-2 border-primary-dark rounded-b-md p-4">
    <v-tabs-window v-model="tab">
      <v-tabs-window-item value="credits">
        <div class="mb-4">
          <ContainersTransactionsCsvCreditImport />
        </div>
        <div class="mb-4">
          <ContainersTransactionsCsvCreditTable />
        </div>
      </v-tabs-window-item>
    </v-tabs-window>
  </div>
</template>
