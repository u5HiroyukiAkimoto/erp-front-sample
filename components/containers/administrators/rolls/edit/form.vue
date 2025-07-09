<script setup lang="ts">
import type { RollGroupData as RollGroupEditData } from '@/components/containers/administrators/rolls/edit/types'
// const snackbarStore = useSnackbarStore()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-rolls-new')
const isFetching = ref(false)

const formData = defineModel<RollGroupEditData>({
  default: {
    id: null,
    role: '',
    hasRole: [],
  },
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'administrators-rolls' })
    return
  }
  navigateTo({ name: 'administrators-rolls-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiAdministratorsRollsEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
