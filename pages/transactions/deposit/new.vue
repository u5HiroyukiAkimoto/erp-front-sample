<script setup lang="ts">
// ページコンポーネントは基本的にコンテナコンポーネントを呼び出すだけの薄い層

const tab = ref<'sales' | 'payments'>('sales')
const onClickCsvUpload = () => {
  // CSVアップロードの処理をここに実装
  console.log('CSVアップロードをクリックしました')
}
</script>

<template>
  <div>
    <v-card>
      <v-card-item>
        <v-card-title class="mb-2"
          >登録データ詳細
          <span class="text-red-500 mr-1 text-sm">
            <font-awesome-icon
              :icon="['fas', 'asterisk']"
              class="text-xs mr-1"
            />は必須項目です
          </span>
        </v-card-title>

        <v-card-subtitle class="mb-4" opacity="1">
          <v-btn
            color="primaryDark"
            class="float-right"
            @click="onClickCsvUpload"
          >
            CSVで一括登録
          </v-btn>
        </v-card-subtitle>

        <v-tabs
          v-model="tab"
          class="mb-4"
          color="primaryDark"
          background-color="primaryLight"
          slider-color="primaryDark"
          slider-size="3"
          density="compact"
          rounded="lg"
          fixed-tabs
        >
          <v-tab value="sales">売上</v-tab>
          <v-tab value="payments">支払</v-tab>
        </v-tabs>

        <v-tabs-window v-model="tab">
          <v-tabs-window-item
            v-for="item in ['sales', 'payments']"
            :key="item"
            :value="item"
          >
            <ContainersTransactionsNewForm />
          </v-tabs-window-item>
        </v-tabs-window>
      </v-card-item>
    </v-card>
  </div>
</template>
