<script setup lang="ts">
import { AUTHORITY_GROUP_OPTIONS } from '@/constants/employees'
import type { SearchUsers } from '@/components/containers/employees/types/search'

type Props = {
  modelValue?: boolean
}

type Emit = {
  'update:modelValue': [value: boolean]
  search: [conditions: SearchUsers]
}

defineProps<Props>()

const emit = defineEmits<Emit>()

const { updateUrlQuery, setSearchConditionsFromQuery } =
  useEmployeeSearchQuery()
const route = useRoute()

const searchUsers = ref<SearchUsers>({
  fullName: '',
  email: '',
  authorityGroup: '',
})

// コンポーネントマウント時にURLクエリパラメータから検索条件を復元
onMounted(() => {
  setSearchConditionsFromQuery(route.query, searchUsers)
})

const onSearch = async () => {
  // URLクエリパラメータを更新
  updateUrlQuery(searchUsers.value)
  // 親コンポーネントに検索条件を通知
  emit('search', searchUsers.value)
}

const authorityGroupOptions = computed(() => {
  return AUTHORITY_GROUP_OPTIONS.map((option) => ({
    label: option.label,
    value: option.value,
  }))
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">ユーザー検索</p>
      </div>
    </div>

    <UiEmployeesSearch
      v-model="searchUsers"
      :authority-group-options="authorityGroupOptions"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
