import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
} from '~/stores/transactions/types/api'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

export const useOrderMergeTransactionStore = defineStore(
  'orderMergeTransaction',
  () => {
    const runtimeConfig = useRuntimeConfig()
    const BASE_URL = runtimeConfig.public.config.baseURL
    const sourceCredits = ref<GetCreditApiResponse[]>([])
    const sourceDebits = ref<GetDebitApiResponse[]>([])
    const targetCredits = ref<GetCreditApiResponse[]>([])
    const targetDebits = ref<GetDebitApiResponse[]>([])

    const selectedSourceTransactions = ref<TableItem['id'][]>([])

    const sourceOrder = computed(() => {
      return {
        id: sourceCredits.value[0]?.order_id || sourceDebits.value[0]?.order_id,
        code:
          sourceCredits.value[0]?.order_code ||
          sourceDebits.value[0]?.order_code,
        name:
          sourceCredits.value[0]?.order_name ||
          sourceDebits.value[0]?.order_name,
      }
    })

    const targetOrder = computed(() => {
      return {
        id: targetCredits.value[0]?.order_id || targetDebits.value[0]?.order_id,
        code:
          targetCredits.value[0]?.order_code ||
          targetDebits.value[0]?.order_code,
        name:
          targetCredits.value[0]?.order_name ||
          targetDebits.value[0]?.order_name,
      }
    })

    const fetchSourceTransactionsData = async (query?: LocationQuery) => {
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<GetCreditApiResponse[]>('/v1/credits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
        $fetch<GetDebitApiResponse[]>('/v1/debits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
      ])
      sourceCredits.value = creditsResponse
      sourceDebits.value = debitsResponse
    }

    const fetchTargetTransactionsData = async (query?: LocationQuery) => {
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<GetCreditApiResponse[]>('/v1/credits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
        $fetch<GetDebitApiResponse[]>('/v1/debits', {
          method: 'GET',
          baseURL: BASE_URL,
          params: query,
        }),
      ])
      targetCredits.value = creditsResponse
      targetDebits.value = debitsResponse
    }

    // 共通のユーティリティ関数
    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return '-'

      const d = dayjs(dateString, 'YYYY-MM-DD')
      if (!d.isValid()) return '-'

      return d.format('YYYY/MM/DD')
    }

    // トランザクションデータを統合し、整形する関数
    const processTransactions = (
      credits: GetCreditApiResponse[],
      debits: GetDebitApiResponse[]
    ): TableItem[] => {
      const combined = [
        ...credits.map((c) => ({
          id: `credit_${c.id}`,
          dbId: c.id,
          type: '入金' as const,
          department: c.department_name,
          project: c.project_name,
          siteId: String(c.site_id),
          orderId: String(c.order_id),
          code: c.order_code,
          constructionName: c.order_name,
          supplierName: c.supplier_name,
          invoiceAmountPreTax: c.amount_pre_tax,
          recordingDate: formatDate(c.recording_date),
          createdAt: c.created_at, // ソート用のキー
        })),
        ...debits.map((d) => ({
          id: `debit_${d.id}`,
          dbId: d.id,
          type: '出金' as const,
          department: d.department_name,
          project: d.project_name,
          siteId: String(d.site_id),
          orderId: String(d.order_id),
          code: d.order_code,
          constructionName: d.order_name,
          supplierName: d.supplier_name,
          invoiceAmountPreTax: d.amount_pre_tax,
          recordingDate: formatDate(d.recording_date),
          createdAt: d.created_at, // ソート用のキー
        })),
      ]
      // 作成日（降順）でソート
      return combined.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }

    const processedSourceTransactions = computed<TableItem[]>(() =>
      processTransactions(sourceCredits.value, sourceDebits.value)
    )

    const processedTargetTransactions = computed<TableItem[]>(() =>
      processTransactions(targetCredits.value, targetDebits.value)
    )

    const moveToTargetOrders = () => {}
    return {
      sourceOrder,
      targetOrder,
      moveToTargetOrders,
      processedSourceTransactions,
      processedTargetTransactions,
      selectedSourceTransactions,
      fetchSourceTransactionsData,
      fetchTargetTransactionsData,
    }
  }
)
