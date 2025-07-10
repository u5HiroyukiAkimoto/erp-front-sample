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
    // id: role.id,
    // role: role.name,
    // transaction: role.financeAccess,
    // order: role.orderProjectAccess,
    // orderMerge: role.orderMerge,
    // report: role.report,
    // progress: role.progress,
    // storage: role.storage,
    // stockImport: role.stockImport,
    // masterManageAdmin: role.masterManageAdmin,
    // masterManageDepartment: role.masterManageDepartment,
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
