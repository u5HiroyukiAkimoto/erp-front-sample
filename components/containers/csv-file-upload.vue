<script setup lang="ts"></script>

<template>
  <div class="px-10">
    <UiBoxInfo bg-color="gray-light" icon="mdi-upload">
      <template #header>
        <p>CSVファイルを選択してアップロードしてください</p>
      </template>
      <div class="flex justify-start items-start">
        <div class="w-3/4 pr-10">
          <UiFormCsvUpload />
        </div>
        <div class="w-1/4 flex flex-wrap justify-end">
          <UiButtonUpload text="CSVアップロード" />
        </div>
      </div>
    </UiBoxInfo>
  </div>
</template>
