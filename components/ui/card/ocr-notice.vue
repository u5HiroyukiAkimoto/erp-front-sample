<script setup lang="ts"></script>

<template>
  <div class="px-10">
    <UiCardInfo bg-color="white" icon="mdi-file-pdf">
      <template #header>
        <p>帳票読み取り機能（AI-OCR）のご案内</p>
      </template>
      <div class="flex justify-start items-center">
        <div class="w-3/4 pr-10">
          AI-OCRを利用して入金データ一括登録用のCSVファイルが出力ができます。
          CSVデータを出力後、この画面に戻りCSVファイルをアップロードしてください。
        </div>
        <div class="w-1/4 flex flex-wrap justify-end">
          <v-btn
            color="primaryDark"
            text="AI-OCRを開く"
            href=""
            target="_blank"
          >
            <template #append>
              <v-icon icon="mdi-open-in-new" />
            </template>
          </v-btn>
          <p class="s-full mt-2 text-xs text-right">＊別タブが開きます</p>
        </div>
      </div>
    </UiCardInfo>
  </div>
</template>
