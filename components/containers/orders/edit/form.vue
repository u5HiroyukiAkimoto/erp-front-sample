<script setup lang="ts">
import { useValidateOrderForm } from '@/composables/orders/use-validate-order-form'

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)
const { getOrderById, resetOrder, postOrder, putOrder } = orderEditStore

const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'orders-new')

onMounted(async () => {
  isFetching.value = true
  try {
    resetOrder()

    const promises = [fetchProjectList(), fetchEmployeeList()]
    await Promise.all(promises)

    if (!isNewPage.value) {
      await fetchOrderById()
    }
  } finally {
    isFetching.value = false
  }
})

const isFetching = defineModel<boolean>({
  default: false,
})

const fetchOrderById = async () => {
  try {
    await getOrderById(id)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}

/**
 * プロジェクト一覧を取得
 */
const projectStore = useProjectStore()
const { fetchProjects } = projectStore
const { projects } = storeToRefs(projectStore)
const projectOptions = computed(() => {
  return projects.value.map((project) => ({
    title: project.name,
    value: project.id,
  }))
})
const fetchProjectList = async () => {
  try {
    await fetchProjects()
  } catch (err) {
    handleApiError(err, 'プロジェクトの取得に失敗しました。')
  }
}

/**
 * ユーザー一覧を取得
 */
const employeeStore = useEmployeeStore()
const { fetchEmployees } = employeeStore
const { employees } = storeToRefs(employeeStore)
const employeeOptions = computed(() => {
  return employees.value.map((employee) => ({
    title: `${employee.lastName} ${employee.firstName}`,
    value: employee.id,
  }))
})
const fetchEmployeeList = async () => {
  try {
    await fetchEmployees()
  } catch (err) {
    handleApiError(err, '社員データの取得に失敗しました。')
  }
}

const updateOrder = async () => {
  try {
    if (isNewPage.value) {
      await postOrder()
      navigateTo({ name: 'orders' })
      showSuccess('オーダーを新規登録しました')
      return
    }

    await putOrder(id)
    navigateTo({ name: 'orders-id', params: { id } })
    showSuccess('オーダーを更新しました')
  } catch (err) {
    handleApiError(err, 'オーダーの保存に失敗しました。')
  }
}

const { validate } = useValidateOrderForm()
const onSubmit = async () => {
  const errors = validate(order)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  isFetching.value = true
  await updateOrder()
  isFetching.value = false
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'orders' })
    return
  }
  navigateTo({ name: 'orders-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiOrdersEditForm
    v-model="order"
    :projects="projectOptions"
    :employees="employeeOptions"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
