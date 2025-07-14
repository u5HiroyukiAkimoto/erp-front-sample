<script setup lang="ts">
import type { RoleFormData } from '@/stores/roles/types'

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-roles-new')
const isFetching = ref(false)

const formData = defineModel<RoleFormData>({
  default: {
    name: '',
    creditDebitAccess: false,
    reportAccess: false,
    inventoryAccess: false,
    editOrderAccess: false,
    transferOrderAccess: false,
    corporateMasterAccess: false,
    departmentMasterAccess: false,
    budgetAccess: false,
    constructionAccess: false,
    storageAccess: false,
    systemAdminAccess: false,
  },
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'administrators-roles' })
    return
  }
  navigateTo({ name: 'administrators-roles-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiRolesEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
