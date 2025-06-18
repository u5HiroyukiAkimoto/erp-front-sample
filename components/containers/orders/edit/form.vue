<script setup lang="ts">
import type {
  TransactionCreditFormData,
  TransactionDebitFormData,
} from '@/components/containers/transactions/types'
import type { CommonItem as UiOrdersEditTableCommonItem } from '@/components/ui/orders/edit/table.vue'
import type { Item as UiOrdersEditTableItem } from '@/components/ui/orders/edit/data-table.vue'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// const creditStore = useCreditStore()
// const { formData } = storeToRefs(creditStore)
// const route = useRoute()
const router = useRouter()
const isCreditsModalOpen = ref(false)
const isDebitsModalOpen = ref(false)
const creditData = ref<TransactionCreditFormData | null>(null)
const debitData = ref<TransactionDebitFormData | null>(null)

const emit = defineEmits(['submit', 'cancel', 'toEditPage'])

// サンプルデータ
const commonItems: UiOrdersEditTableCommonItem = reactive({
  orderId: '123',
  siteId: '12345',
  constructionName: '工事名工事名',
})
const items: UiOrdersEditTableItem[] = [
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
]

const onClickToEditPage = () => {
  emit('toEditPage')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

const onClickRow = (item: UiOrdersEditTableItem) => {
  console.log(item)
  // isModalOpen.value = true
}
const onCancel = () => {
  router.go(-1)
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-4">
      <UiOrdersEditTable
        v-model:common-items="commonItems"
        :items
        :is-editable
      />
    </div>
    <UiOrdersEditDataTable :items :is-editable @click="onClickRow" />
    <div class="flex-col lg:grid lg:grid-cols-2">
      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <template v-if="isEditable">
          <v-btn color="gray" @click="onCancel">キャンセル</v-btn>
          <v-btn color="primaryDark" type="submit">更新</v-btn>
        </template>
        <template v-else>
          <v-btn color="primaryDark" @click="onClickToEditPage">
            <span class="font-bold px-4">編集</span>
          </v-btn>
        </template>
      </div>
    </div>
  </form>

  <UiTransactionsCreditCsvModal
    v-model:is-open="isCreditsModalOpen"
    :open-data="creditData"
  />
  <UiTransactionsDebitCsvModal
    v-model:is-open="isDebitsModalOpen"
    :open-data="debitData"
  />
</template>
