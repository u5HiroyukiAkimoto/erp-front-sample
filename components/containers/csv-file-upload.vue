<script setup lang="ts"></script>

<template>
  <div class="px-10">
    <UiBoxInfo bg-color="white" icon="mdi-tray-arrow-up">
      <template #header>
        <p>CSVファイルを選択してアップロードしてください</p>
      </template>
      <div class="flex justify-start items-center">
        <div class="w-3/4 pr-10"></div>
        <div class="w-1/4 flex flex-wrap justify-end">
          <UiButtonPrimary text="CSVアップロード" href="" is-target-blank />
        </div>
      </div>
    </UiBoxInfo>
  </div>
</template>
