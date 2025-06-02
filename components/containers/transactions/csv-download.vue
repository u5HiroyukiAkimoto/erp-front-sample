<script setup lang="ts"></script>

<template>
  <div class="px-10">
    <UiCardInfo bg-color="gray-light" icon="mdi-download" is-tile>
      <template #header>
        <p>出力内容を指定してCSVファイルをダウンロードしてください</p>
      </template>
      <div>表示結果集計表形式、キャッシュフロー表形式</div>
      <div class="w-full flex flex-wrap justify-center mt-3">
        <v-btn color="primaryDark" text="CSVダウンロード" size="large" />
      </div>
    </UiCardInfo>
  </div>
</template>

<style scoped></style>
