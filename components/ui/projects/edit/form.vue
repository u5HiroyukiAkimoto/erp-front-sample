<script setup lang="ts">
import { initialProjectFormData } from '@/stores/projects/edit'
import type { ProjectFormData } from '@/stores/projects/types'
import type { departmentOption } from '@/components/containers/projects/edit/types'
import { SB_RELATED_WORK_OPTIONS } from '@/components/containers/projects/edit/types'

type Props = {
  departments?: departmentOption[]
}

const props = withDefaults(defineProps<Props>(), {
  departments: () => [],
})

const formData = defineModel<ProjectFormData>({
  default: {
    ...initialProjectFormData,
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
        tooltip="プロジェクト名を入力"
        placeholder="例: プロジェクト名1"
        class="lg:border-r border-t"
      />
      <UiFormRowAutocomplete
        v-model="formData.department.id"
        :required="true"
        :full-width="true"
        label="部門名"
        tooltip="部門IDを入力すると表示されます"
        placeholder="例: 部門 XXX"
        :items="props.departments"
        class="lg:col-span-2 lg:border-r border-t lg:border-l"
      />
      <UiFormRowNumberField
        v-model="formData.targetGrossProfitRate"
        :required="true"
        label="粗利益率"
        tooltip="粗利益率を入力"
        placeholder="0"
        :precision="2"
        class="lg:border-l lg:border-r border-t lg:border-b"
        append-text="%"
      />
      <UiFormRowNumberField
        v-model="formData.targetOrdinaryProfitRate"
        :required="true"
        label="経常利益率"
        tooltip="経常利益率を入力"
        placeholder="0"
        :precision="2"
        class="lg:border-r border-t border-b"
        append-text="%"
      />
      <UiFormRowRadio
        v-model="formData.isSbRelated"
        :required="true"
        label="SB関連工事か否か"
        tooltip="SB関連工事か否かを選択してください"
        :options="SB_RELATED_WORK_OPTIONS"
        class="lg:border-r border-t border-b lg:border-l"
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
