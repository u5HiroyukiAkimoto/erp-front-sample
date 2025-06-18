<script setup lang="ts">
import type {
  TransactionCreditFormData,
  TransactionDebitFormData,
} from '@/components/containers/transactions/types'
import type { CommonItem as UiOrdersEditTableCommonItem } from '~/components/ui/orders/edit/form.vue'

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
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <UiOrdersEditTable v-model:common-items="commonItems" :items :is-editable />
  </form>
</template>
