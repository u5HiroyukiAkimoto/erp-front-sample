<script setup lang="ts"></script>

<template>
  <UiCardInfo bg-color="gray-light" icon="mdi-download" is-tile>
    <template #header>
      <p>2種類の形式でCSVファイルがダウンロード可能です</p>
    </template>
    <div class="flex flex-wrap justify-center gap-4">
      <v-btn color="primaryDark" text="表示結果集計表形式" size="large" />
      <v-btn color="primaryDark" text="キャッシュフロー表形式" size="large" />
    </div>
  </UiCardInfo>
</template>
