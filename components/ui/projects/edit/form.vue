<script setup lang="ts">
import type { ProjectsFormData } from '@/stores/projects/types'

const formData = defineModel<ProjectsFormData>({
  default: {
    code: '',
    name: '',
    gross_profit_margin: 0,
    operating_profit_margin: 0,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'masters-projects-new')

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.code"
        :required="true"
        label="プロジェクトID"
        tooltip="プロジェクトIDを入力"
        placeholder="例: 123"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        label="プロジェクト名"
        tooltip="部門名を入力"
        placeholder="例: 部門名1"
        class="lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.gross_profit_margin"
        :required="true"
        label="粗利益率"
        tooltip="粗利益率を入力"
        placeholder="0"
        class="lg:border-l lg:border-r border-t lg:border-b"
      />
      <UiFormRowTextField
        v-model="formData.operating_profit_margin"
        :required="true"
        label="営業利益率"
        tooltip="営業利益率を入力"
        placeholder="0"
        class="lg:border-r border-t border-b"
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
