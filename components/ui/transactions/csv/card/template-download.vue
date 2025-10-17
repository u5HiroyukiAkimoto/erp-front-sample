<script setup lang="ts">
const downloadCreditCsv = async () => {
  try {
    const response = await fetch('/csv/credits_sample.csv')
    const csvData = await response.text()

    const csvWithBom = '\uFEFF' + csvData

    const blob = new Blob([csvWithBom], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'credits_sample.csv'
    link.click()

    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Failed to download CSV:', error)
  }
}

const downloadDebitCsv = async () => {
  try {
    const response = await fetch('/csv/debits_sample.csv')
    const csvData = await response.text()

    const csvWithBom = '\uFEFF' + csvData

    const blob = new Blob([csvWithBom], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'debits_sample.csv'
    link.click()

    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Failed to download CSV:', error)
  }
}
</script>

<template>
  <UiCardInfo bg-color="primary-light" icon="mdi-information-outline">
    <template #header>
      <p>専用のCSVファイルを作成してください</p>
    </template>
    <div class="mb-4">入金、支払いのデータは専用CSVファイルが必要です。</div>
    <div class="flex justify-center gap-10">
      <v-btn
        color="primaryDark"
        text="入金情報登録用CSVテンプレート"
        @click="downloadCreditCsv"
      >
        <template #prepend>
          <v-icon icon="mdi-download" />
        </template>
      </v-btn>
      <v-btn
        color="primaryDark"
        text="出金情報登録用CSVテンプレート"
        @click="downloadDebitCsv"
      >
        <template #prepend>
          <v-icon icon="mdi-download" />
        </template>
      </v-btn>
    </div>
  </UiCardInfo>
</template>
