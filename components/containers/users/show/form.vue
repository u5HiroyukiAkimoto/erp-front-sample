<script setup lang="ts">
const route = useRoute()
const userId = Number(route.params.id)
// 後に削除される型宣言
export type Item = {
  number: number
  lastName: string
  firstName: string
  email: string
  departmentId: number
}
const items = {
  number: 2,
  lastName: '山田',
  firstName: '太郎',
  email: 'yamada@example.com',
  departmentId: 2,
}

const isFetching = ref(false)

const onClickToEditPage = () => {
  navigateTo(`/users/${userId}/edit`)
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiUsersShowDisplay :items @to-edit-page="onClickToEditPage" />
</template>
