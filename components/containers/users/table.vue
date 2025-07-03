<script setup lang="ts">
// サンプルデータ
const items = [
  {
    id: 1,
    number: 1,
    lastName: '山田',
    firstName: '太郎1',
    email: 'yamada@example.com',
    departmentId: 1,
  },
  {
    id: 2,
    number: 1,
    lastName: '山田',
    firstName: '太郎3',
    email: 'yamada@example.com',
    departmentId: 1,
  },
  {
    id: 3,
    number: 1,
    lastName: '山田',
    firstName: '太郎2',
    email: 'yamada@example.com',
    departmentId: 1,
  },
  {
    id: 4,
    number: 1,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentId: 1,
  },
  {
    id: 5,
    number: 1,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentId: 1,
  },
  {
    id: 6,
    number: 1,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentId: 1,
  },
]
// API連携時にstoresに移設↓
const formattedItems = computed(() =>
  items.map((item) => ({
    ...item,
    fullName: `${item.lastName} ${item.firstName}`,
  }))
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  router.push(`/users/${id}`)
}

const fetching = ref(false)
</script>

<template>
  <UiUsersTable
    :items="formattedItems"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
    @click="onClickRow"
  />
</template>
