<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDの詳細',
      to: '',
    },
  ],
})
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore // showSuccessは一旦コメントアウト中のため消しています

// const creditStore = useCreditStore()
// const { resetForm, getCreditData, deleteCreditData } = creditStore

// const { handleApiError } = useApiErrorHandling()

// const route = useRoute()
// const { id } = route.params

onMounted(async () => {
  //   resetForm()
  //   await fetchData()
})

const isSubmitting = ref(false) //
// const fetchData = async () => {
//   if (!id || typeof id !== 'string') {
//     showError('オーダーIDに紐づく情報が見つかりません。')
//     return
//   }

//   isSubmitting.value = true
//   try {
//     await getCreditData(id)
//   } catch (err) {
//     handleApiError(err, 'オーダーID情報の取得に失敗しました。')
//     resetForm()
//     navigateTo('/orders')
//   } finally {
//     isSubmitting.value = false
//   }
// }

const onClickDelete = async () => {
  showError('現在削除機能は実装されていません')

  //   if (isSubmitting.value) return
  //   if (!confirm('オーダーIDを削除しますか？')) return

  //   if (!id || typeof id !== 'string') {
  // showError('オーダーIDに紐づく情報が見つかりません。')
  // return
  //   }

  //   isSubmitting.value = true
  //   try {
  //     await deleteCreditData(id)
  //     showSuccess('オーダーIDを削除しました。')
  //     navigateTo('/orders')
  //   } catch (err) {
  //     handleApiError(err, 'オーダーIDの削除に失敗しました。')
  //   } finally {
  //     isSubmitting.value = false
  //   }
}
</script>

<template>
  <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択したオーダーID詳細
        </span>
      </v-card-title>

      <ContainersOrdersEditForm :is-editable="false" @delete="onClickDelete" />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/orders">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
