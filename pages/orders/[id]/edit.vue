<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDの編集',
      to: '/orders/edit',
    },
  ],
})

const onSubmit = async () => {
  // if (isSubmitting.value) return
  // if (!id || typeof id !== 'string') {
  //   handleApiError(new Error('入金データのIDが見つかりません。'))
  //   return
  // }
  // try {
  //   isSubmitting.value = true
  //   await putCreditData(id)
  //   showSuccess('入金データを更新しました')
  //   navigateTo('/transactions')
  // } catch (err) {
  //   handleApiError(err, '入金データの更新に失敗しました。')
  // } finally {
  //   isSubmitting.value = false
  // }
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

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択したオーダーID詳細
        </span>
      </v-card-title>

      <ContainersOrdersEditForm :is-editable="true" @submit="onSubmit" />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/orders">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
