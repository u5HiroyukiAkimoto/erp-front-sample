<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDの新規登録',
      to: '/orders/new',
    },
  ],
})

// const isSubmitting = ref(false)
const onSubmit = async () => {
  // try {
  //   isSubmitting.value = true
  //   await postCreditData()
  //   showSuccess('入金データを新規登録しました')
  //   navigateTo('/transactions')
  // } catch (err) {
  //   handleApiError(err, '入金データの登録に失敗しました。')
  // }
  // isSubmitting.value = false
}
</script>
<template>
  <!-- <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay> -->

  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          登録データ詳細
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersTransactionsCreditForm
        :is-editable="true"
        @submit="onSubmit"
      />
    </v-card-item>
  </v-card>

  <v-btn color="primaryDark" class="mt-4" to="/orders">
    <v-icon left class="mr-2">mdi-arrow-left</v-icon>
    一覧へ戻る
  </v-btn>
</template>
