<script setup lang="ts">
import type { RoleTableItem } from '@/components/containers/administrators/rolls/types/table'

const { handleApiError } = useApiErrorHandling()

const isFetching = ref(false)

onMounted(async () => {
  isFetching.value = true
  try {
    await fetchRoleList()
  } finally {
    isFetching.value = false
  }
})

const roleStore = useRoleStore()
const { fetchRoles } = roleStore
const { roles } = storeToRefs(roleStore)
const items = computed<RoleTableItem[]>(() => {
  return roles.value.map((role) => ({
    id: role.id,
    role: role.name,
    creditDebit: role.creditDebitAccess,
    report: role.reportAccess,
    inventory: role.inventoryAccess,
    editOrder: role.editOrderAccess,
    transferOrder: role.transferOrderAccess,
    corporateMaster: role.corporateMasterAccess,
    departmentMaster: role.departmentMasterAccess,
    budget: role.budgetAccess,
    construction: role.constructionAccess,
    storage: role.storageAccess,
    systemAdmin: role.systemAdminAccess,
  }))
})
const fetchRoleList = async () => {
  try {
    await fetchRoles()
  } catch (err) {
    handleApiError(err, '権限の取得に失敗しました。')
  }
}
</script>

<template>
  <UiAdministratorsRollsTable :items :loading="isFetching" />
</template>
