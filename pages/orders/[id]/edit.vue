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

const router = useRouter()
const emit = defineEmits(['submit'])

const onSubmit = () => {
  emit('submit')
}

const onCancel = () => {
  router.go(-1)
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

      <ContainersOrdersEditForm :is-editable="true" @submit="onSubmit" />

      <ContainersOrdersEditTable />

      <div class="flex-col lg:grid lg:grid-cols-2">
        <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
          <v-btn color="gray" @click="onCancel">キャンセル</v-btn>
          <v-btn color="primaryDark" type="submit">更新</v-btn>
        </div>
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
