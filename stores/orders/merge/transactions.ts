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
          isOffsetRecord: false, // APIレスポンスには相殺レコードは含まれない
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
          isOffsetRecord: false, // APIレスポンスには相殺レコードは含まれない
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

    // isOffsetRecordのkeyがあるcreditsとdebitsを返す
    const processedTargetCreditsWithOffset = computed<TableItem[]>(() => {
      return processedTargetTransactions.value.filter(
        (item) => item.isOffsetRecord && item.type === '入金'
      )
    })
    const processedTargetDebitsWithOffset = computed<TableItem[]>(() => {
      return processedTargetTransactions.value.filter(
        (item) => item.isOffsetRecord && item.type === '出金'
      )
    })

    // Source側：相殺レコードを除外したデータ（実際のトランザクションのみ）
    const sourceCreditsForSave = computed(() =>
      processedTargetCreditsWithOffset.value.filter(
        (credit) => !credit.isOffsetRecord
      )
    )
    const sourceDebitsForSave = computed(() =>
      processedTargetDebitsWithOffset.value.filter(
        (debit) => !debit.isOffsetRecord
      )
    )

    // 相殺レコードを作成する関数
    const createOffsetRecords = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[]
    ) => {
      const offsetCredits: GetCreditApiResponse[] = selectedCredits.map(
        (credit) => ({
          ...credit,
          id: `${credit.id}_${Date.now()}`, // 一意なIDを生成
          amount_pre_tax: -credit.amount_pre_tax, // マイナス計上
          created_at: new Date().toISOString(), // 最新の作成日時
          isOffsetRecord: true, // 相殺レコードフラグを設定
        })
      )

      const offsetDebits: GetDebitApiResponse[] = selectedDebits.map(
        (debit) => ({
          ...debit,
          id: `${debit.id}_${Date.now()}`, // 一意なIDを生成
          amount_pre_tax: -debit.amount_pre_tax, // マイナス計上
          created_at: new Date().toISOString(), // 最新の作成日時
          isOffsetRecord: true, // 相殺レコードフラグを設定
        })
      )

      return { offsetCredits, offsetDebits }
    }

    // 選択されたトランザクションをターゲットに移動する関数
    const moveTransactionsToTarget = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[]
    ) => {
      const targetOrderId = targetOrder.value.id
      const targetOrderCode = targetOrder.value.code
      const targetOrderName = targetOrder.value.name

      const movedCredits = selectedCredits.map((credit) => ({
        ...credit,
        order_id: targetOrderId,
        order_code: targetOrderCode,
        order_name: targetOrderName,
      }))

      const movedDebits = selectedDebits.map((debit) => ({
        ...debit,
        order_id: targetOrderId,
        order_code: targetOrderCode,
        order_name: targetOrderName,
      }))

      // ターゲットに移動したトランザクションを追加
      targetCredits.value = [...targetCredits.value, ...movedCredits]
      targetDebits.value = [...targetDebits.value, ...movedDebits]
    }

    // ソースのデータを更新する関数
    const updateSourceWithOffsets = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[],
      offsetCredits: GetCreditApiResponse[],
      offsetDebits: GetDebitApiResponse[]
    ) => {
      // ソースから選択されたトランザクションを削除し、相殺レコードを先頭に追加
      sourceCredits.value = [
        ...offsetCredits,
        ...sourceCredits.value.filter(
          (c) => !selectedCredits.some((sc) => sc.id === c.id)
        ),
      ]
      sourceDebits.value = [
        ...offsetDebits,
        ...sourceDebits.value.filter(
          (d) => !selectedDebits.some((sd) => sd.id === d.id)
        ),
      ]
    }

    const moveToTargetOrders = () => {
      const selectedIds = selectedSourceTransactions.value
      if (selectedIds.length === 0) return

      // 選択されたトランザクションを特定
      const selectedCredits: GetCreditApiResponse[] = []
      const selectedDebits: GetDebitApiResponse[] = []

      selectedIds.forEach((id) => {
        if (id.startsWith('credit_')) {
          const creditId = id.replace('credit_', '')
          const credit = sourceCredits.value.find(
            (c) => String(c.id) === creditId
          )
          if (credit) {
            selectedCredits.push(credit)
          }
        } else if (id.startsWith('debit_')) {
          const debitId = id.replace('debit_', '')
          const debit = sourceDebits.value.find((d) => String(d.id) === debitId)
          if (debit) {
            selectedDebits.push(debit)
          }
        }
      })

      // 1. 相殺レコードを作成
      const { offsetCredits, offsetDebits } = createOffsetRecords(
        selectedCredits,
        selectedDebits
      )

      // 2. ターゲットに移動
      moveTransactionsToTarget(selectedCredits, selectedDebits)

      // 3. ソースを更新
      updateSourceWithOffsets(
        selectedCredits,
        selectedDebits,
        offsetCredits,
        offsetDebits
      )

      // 4. 選択状態をクリア
      selectedSourceTransactions.value = []
    }
    return {
      sourceOrder,
      targetOrder,
      moveToTargetOrders,
      processedSourceTransactions,
      processedTargetTransactions,
      selectedSourceTransactions,
      fetchSourceTransactionsData,
      fetchTargetTransactionsData,
      sourceCreditsForSave,
      sourceDebitsForSave,
    }
  }
)
