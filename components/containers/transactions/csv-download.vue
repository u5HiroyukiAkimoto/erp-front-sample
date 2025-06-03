<script setup lang="ts">
const CSV_DOWNLOAD_OPTIONS = [
  { label: '表示結果集計表形式', value: '0' },
  { label: 'キャッシュフロー表形式', value: '1' },
]

const selectCsvFormat = defineModel<string>({ default: '0' })
</script>

<template>
  <div class="px-10">
    <UiCardInfo bg-color="gray-light" icon="mdi-download" is-tile>
      <template #header>
        <p>出力内容を指定してCSVファイルをダウンロードしてください</p>
      </template>
      <div class="flex flex-wrap">
        <v-radio-group
          v-model="selectCsvFormat"
          inline
          color="primaryDark"
          density="compact"
        >
          <v-radio
            v-for="option in CSV_DOWNLOAD_OPTIONS"
            :key="option.value"
            :label="option.label"
            :value="option.value"
            class="mr-4"
          />
        </v-radio-group>
        <v-btn color="primaryDark" text="CSVダウンロード" size="large" />
      </div>
    </UiCardInfo>
  </div>
</template>

<style scoped></style>
