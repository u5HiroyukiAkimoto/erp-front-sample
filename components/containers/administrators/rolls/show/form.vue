<script setup lang="ts">
const route = useRoute()
const rollId = Number(route.params.id)

const items = {
  id: rollId,
  lastName: '山田',
  firstName: '太郎',
  userNumber: '123',
  email: 'yamada@mail.com',
  departmentName: 1,
  departmentNumber: 11,
  authorityGroup: 1,
}

const isFetching = ref(false)

const onClickToEditPage = () => {
  navigateTo(`/administrators/rolls/${rollId}/edit`)
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiAdministratorsRollsShowDisplay :items @to-edit-page="onClickToEditPage" />
</template>
