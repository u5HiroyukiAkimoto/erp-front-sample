<script lang="ts" setup>
import type {
  OrderOption,
  SupplierOption,
  TransactionCreditFormData,
} from '@/components/containers/transactions/types'

type Props = {
  openData: TransactionCreditFormData | null
  orders: OrderOption[]
  suppliers: SupplierOption[]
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
        <v-card title="取引のCSVデータ詳細">
          <div class="p-4">
            <template v-if="openData">
              <UiTransactionsCreditReadonly
                v-model="openData"
                :orders="props.orders"
                :suppliers="props.suppliers"
                :is-editable="false"
              />
            </template>
            <template v-else>
              <p>データが取得できませんでした。</p>
            </template>
          </div>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>
