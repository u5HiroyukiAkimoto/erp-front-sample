<script setup lang="ts">
// サンプルデータ
const items = [
  {
    id: 1,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎1',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
  },
  {
    id: 2,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎3',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
  },
  {
    id: 3,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎2',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
  },
  {
    id: 4,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
  },
  {
    id: 5,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
  },
  {
    id: 6,
    userNumber: 1111,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    departmentName: '所属部署名',
    positionName: '役職名',
    authorityGroup: '権限グループ',
    status: '在籍',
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
  router.push(`/employees/${id}`)
}

const fetching = ref(false)
</script>

<template>
  <UiEmployeesTable
    :items="formattedItems"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
    @click="onClickRow"
  />
</template>
