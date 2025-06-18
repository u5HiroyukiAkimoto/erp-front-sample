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

onMounted(async () => {
  //   resetForm()
  //   await fetchData()
})

// const route = useRoute()
const onClickToEditPage = () => {
  // navigateTo(`/order/${route.params.id}/edit`)
  navigateTo(`/orders/123/edit`) // 仮
  // resetForm()
}

const isSubmitting = ref(false)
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

      <!-- <ContainersOrdersEditForm :is-editable="false" @submit="onSubmit" /> -->

      <ContainersOrdersEditTable />

      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn color="primaryDark" @click="onClickToEditPage">
          <span class="font-bold px-4">編集</span>
        </v-btn>
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/orders">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
