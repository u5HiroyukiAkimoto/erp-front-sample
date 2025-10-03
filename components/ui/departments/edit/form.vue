<script setup lang="ts">
import { initialDepartmentFormData } from '@/stores/departments/edit'
import type { DepartmentData } from '@/stores/departments/types'
import type { BaseAutoCompleteOption } from '@/components/containers/transactions/types'

type Props = {
  locationOptions: BaseAutoCompleteOption[]
}

defineProps<Props>()

const formData = defineModel<DepartmentData>({
  default: {
    ...initialDepartmentFormData,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'masters-departments-new')

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-1">
      <UiFormRowTextField
        v-model="formData.code"
        :required="true"
        :full-width="true"
        label="部門ID"
        tooltip="部門IDを入力"
        placeholder="例: 123"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        :full-width="true"
        label="部門名"
        tooltip="部門名を入力"
        placeholder="例: 部門名1"
        class="lg:col-span-2 lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.abbreviation"
        :required="true"
        :full-width="true"
        label="部門略称"
        tooltip="部門略称を入力"
        placeholder="例: 略称1"
        class="lg:col-span-2 lg:border-l lg:border-r border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.locationId"
        :required="true"
        :full-width="true"
        label="拠点名"
        tooltip="拠点を選択"
        :items="locationOptions"
        placeholder="拠点を選択"
        class="lg:border-l lg:border-r border-t border-b"
      />

      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn v-if="isNewPage" color="gray" @click="emit('cancel')"
          >キャンセル</v-btn
        >
        <v-btn v-else color="error" @click="emit('delete')"> 削除 </v-btn>

        <v-btn color="primaryDark" type="submit">
          {{ isNewPage ? '登録' : '更新' }}
        </v-btn>
      </div>
    </div>
  </form>
</template>
