<script setup lang="ts"></script>

<template>
  <UiCardInfo bg-color="primary-light" icon="mdi-information-outline">
    <template #header>
      <p>専用のCSVファイルを作成してください</p>
    </template>
    <div class="mb-4">在庫データ取り込みには専用CSVファイルが必要です。</div>
    <div class="flex justify-center gap-10">
      <v-btn
        color="primaryDark"
        download
        target="_blank"
        rel="noopener"
        href="/csv/inventory_withdrawals_sample.csv"
        text="在庫データ取り込み用CSVテンプレート"
      >
        <template #prepend>
          <v-icon icon="mdi-download" />
        </template>
      </v-btn>
    </div>
  </UiCardInfo>
</template>
