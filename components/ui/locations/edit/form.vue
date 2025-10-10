<script setup lang="ts">
import { initialLocationFormData } from '@/stores/locations/edit'
import type { LocationData } from '@/stores/locations/types'

const formData = defineModel<LocationData>({
  default: {
    ...initialLocationFormData,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'masters-locations-new')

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
        label="拠点コード"
        tooltip="拠点コードを入力"
        placeholder="例: 11111"
        type="number"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        :full-width="true"
        label="拠点名"
        tooltip="拠点名を入力"
        placeholder="例: 拠点名1"
        class="lg:col-span-2 lg:border-l lg:border-r border-t border-b"
      />
      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn v-if="isNewPage" color="gray" @click="emit('cancel')">
          キャンセル
        </v-btn>
        <v-btn v-else color="error" @click="emit('delete')"> 削除 </v-btn>

        <v-btn color="primaryDark" type="submit">
          {{ isNewPage ? '登録' : '更新' }}
        </v-btn>
      </div>
    </div>
  </form>
</template>
