<script setup lang="ts">
import type {
  UserData,
  TableDisplayUser,
} from '@/components/containers/users/types'

type Props = {
  fetching?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  fetching: false,
})
const { fetching } = toRefs(props)

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

const convertToUiUsersTableItem = computed<TableDisplayUser[]>(() =>
  orders.value.map((item: UserData) => {
    return {
      id: item.id,
      code: item.code,
      siteCode: item.siteCode,
      projectName: item.projectName,
      name: item.name,
      creditsCount: item.creditsCount,
      debitsCount: item.debitsCount,
    }
  })
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  router.push(`/users/${id}`)
}
</script>

<template>
  <UiUsersTable
    :items="convertToUiUsersTableItem"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
    @click="onClickRow"
  />
</template>
