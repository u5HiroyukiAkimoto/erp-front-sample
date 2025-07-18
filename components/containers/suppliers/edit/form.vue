<script setup lang="ts">
// const route = useRoute()
// const id = Number(route.params.id)
// const isNewPage = computed(() => route.name === 'masters-suppliers-new')
const isFetching = ref(false)

const supplier = ref({
  code: '',
  name: '',
  jdlName: '',
  bankName: '',
  bankCode: '',
  branchName: '',
  branchCode: '',
  accountType: 1,
  accountNumber: '',
  accountHolderKana: '',
  phoneNumber: '',
  address: '',
  qualifiedBusinessCode: '',
  monthlyPaymentDueDate: 0,
  isInMutualAid: 1,
  remarks: '',
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-suppliers' })
}

const onClickDelete = async () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiSuppliersEditForm
    v-model="supplier"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
