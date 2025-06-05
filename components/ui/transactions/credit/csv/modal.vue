<script lang="ts" setup>
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

type Props = {
  openData: TransactionCreditFormData
}

const props = defineProps<Props>()
const { openData } = toRefs(props)
const isOpen = defineModel<boolean>('isOpen')
</script>

<template>
  <div class="pa-4 text-center">
    <v-dialog
      :model-value="isOpen"
      max-width="800"
      @update:model-value="isOpen = $event"
    >
      <template #default>
        <UiTransactionsCreditForm v-model="openData" :is-editable="false" />
      </template>
    </v-dialog>
  </div>
</template>
