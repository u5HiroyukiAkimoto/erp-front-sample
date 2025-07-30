<script setup lang="ts">
// import { useTransactionStore } from '@/stores/transactions'
import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'

type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

// const transactionStore = useTransactionStore()
// const { processedTransactions } = storeToRefs(transactionStore)
const processedReports = [
  {
    type: '完成',
    key_2: 'ORD-11111',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考A',
  },
  {
    type: '未成',
    key_2: 'ORD-22222',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考B',
  },
  {
    type: '未成',
    key_2: 'ORD-33333',
    key_3: '第57エネコム専用線(供給)',
    key_4: '999,999,999円',
    key_5: '999,999円',
    key_6: '999,999円',
    key_7: '0円',
    key_8: '999,999円',
    key_9: '999,999円',
    key_10: '0円',
    key_11: '999,999,999円',
    remarks: '備考C',
  },
]

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (item: {
  type: TransactionsTableItem['type']
  id: TransactionsTableItem['id']
}) => {
  const typeEn = item.type === '入金' ? 'credit' : 'debit'
  router.push(`/transactions/${typeEn}/${item.id}`)
}
</script>

<template>
  <UiReportsTable
    :items="processedReports"
    :per-page="BASE_PER_PAGE"
    :loading
    @click="onClickRow"
  />
</template>
