<script setup lang="ts">
import { initialIndustrieFormData } from '@/stores/industries/edit'
import type { IndustrieFormData } from '@/stores/industries/types'

const formData = defineModel<IndustrieFormData>({
  default: {
    ...initialIndustrieFormData,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'masters-industries-new')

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
        label="建設業業種コード"
        tooltip="建設業業種コードを入力"
        placeholder="例: 123"
        class="lg:col-span-2 lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        :full-width="true"
        label="建設業業種名"
        tooltip="建設業業種名を入力"
        placeholder="例: 土木工事業"
        class="lg:col-span-2 lg:border-l lg:border-r border-t border-b"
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
