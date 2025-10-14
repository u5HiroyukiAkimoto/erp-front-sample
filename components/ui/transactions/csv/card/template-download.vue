<script setup lang="ts"></script>

<template>
  <UiCardInfo bg-color="primary-light" icon="mdi-information-outline">
    <template #header>
      <p>専用のCSVファイルを作成してください</p>
    </template>
    <div class="mb-4">入金、支払いのデータは専用CSVファイルが必要です。</div>
    <div class="flex justify-center gap-10">
      <v-btn
        color="primaryDark"
        download
        target="_blank"
        rel="noopener"
        href="/csv/credits_sample.csv"
        text="入金情報登録用CSVテンプレート"
      >
        <template #prepend>
          <v-icon icon="mdi-download" />
        </template>
      </v-btn>
      <v-btn
        color="primaryDark"
        download
        target="_blank"
        rel="noopener"
        href="/csv/debits_sample.csv"
        text="出金情報登録用CSVテンプレート"
      >
        <template #prepend>
          <v-icon icon="mdi-download" />
        </template>
      </v-btn>
    </div>
  </UiCardInfo>
</template>
