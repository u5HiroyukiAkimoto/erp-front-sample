import dayjs from 'dayjs'
import { useQueryToString } from '@/composables/use-query-to-string'
import type {
  TransactionQueryParams,
  GetCreditApiResponse,
  GetDebitApiResponse,
  PostMergeTransactionsParams,
} from '~/stores/transactions/types/api'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

export const useOrderMergeTransactionStore = defineStore(
  'orderMergeTransaction',
  () => {
    const { processedQuery } = useQueryToString()

    const runtimeConfig = useRuntimeConfig()

    const _BASE_URL = runtimeConfig.public.config.baseURL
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

    const fetchSourceTransactionsData = async (
      _query?: TransactionQueryParams
    ) => {
      const _processedQuery = processedQuery(_query)
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<GetCreditApiResponse[]>('/v1/credits', {
          method: 'GET',
          baseURL: _BASE_URL,
          params: _processedQuery,
        }),
        $fetch<GetDebitApiResponse[]>('/v1/debits', {
          method: 'GET',
          baseURL: _BASE_URL,
          params: _processedQuery,
        }),
      ])

      sourceCredits.value = creditsResponse
      sourceDebits.value = debitsResponse
    }

    const fetchTargetTransactionsData = async (
      _query?: TransactionQueryParams
    ) => {
      const _processedQuery = processedQuery(_query)
      const [creditsResponse, debitsResponse] = await Promise.all([
        $fetch<GetCreditApiResponse[]>('/v1/credits', {
          method: 'GET',
          baseURL: _BASE_URL,
          params: _processedQuery,
        }),
        $fetch<GetDebitApiResponse[]>('/v1/debits', {
          method: 'GET',
          baseURL: _BASE_URL,
          params: _processedQuery,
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
          siteCode: c.site_code,
          orderId: String(c.order_id),
          code: c.order_code,
          constructionName: c.order_name,
          supplierName: c.supplier_name,
          invoiceAmountPreTax: c.amount_pre_tax,
          recordingDate: formatDate(c.recording_date),
          createdAt: c.created_at, // ソート用のキー
          /**
           * MEMO: 相殺レコードフラグを追加
           * 付け替えができるのは出金レコードのみなので入金レコードは常にtrueにする
           */
          isOffsetRecord: true,
        })),
        ...debits.map((d) => ({
          id: `debit_${d.id}`,
          dbId: d.id,
          type: '出金' as const,
          department: d.department_name,
          project: d.project_name,
          siteCode: d.site_code,
          orderId: String(d.order_id),
          code: d.order_code,
          constructionName: d.order_name,
          supplierName: d.supplier_name,
          invoiceAmountPreTax: d.amount_pre_tax,
          recordingDate: formatDate(d.recording_date),
          createdAt: d.created_at, // ソート用のキー
          /**
           * MEMO: 相殺レコードフラグを追加
           * 出金データでもinvoiceAmountPreTaxがマイナス計上されるデータはtrueにする
           */
          isOffsetRecord:
            d.amount_pre_tax < 0 ? true : d.is_offset_record || false,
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

    // 相殺レコードを作成する関数
    const createOffsetRecords = (
      selectedCredits: GetCreditApiResponse[],
      selectedDebits: GetDebitApiResponse[]
    ) => {
      const offsetCredits: GetCreditApiResponse[] = selectedCredits.map(
        (credit) => ({
          ...credit,
          id: `${credit.id}_${dayjs().valueOf()}`, // 一意なIDを生成
          amount_pre_tax: -credit.amount_pre_tax, // マイナス計上
          created_at: dayjs().toISOString(), // 最新の作成日時
          is_offset_record: true, // 相殺レコードフラグを設定
        })
      )

      const offsetDebits: GetDebitApiResponse[] = selectedDebits.map(
        (debit) => ({
          ...debit,
          id: `${debit.id}_${dayjs().valueOf()}`, // 一意なIDを生成
          amount_pre_tax: -debit.amount_pre_tax, // マイナス計上
          created_at: dayjs().toISOString(), // 最新の作成日時
          is_offset_record: true, // 相殺レコードフラグを設定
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

    /**
     * Source側：相殺レコードを除外したデータ（実際のトランザクションのみ）
     * DB保存時に相殺レコードを除外するための計算プロパティ
     */
    const processedTargetDebitsWithOffset = computed<TableItem[]>(() => {
      return processedTargetTransactions.value.filter(
        (item) => item.type === '出金'
      )
    })
    // isOffsetRecord フラグが false のものをフィルタリング
    // かつ、amountPreTax がマイナス計上されているものを除外
    const sourceDebitsForSave = computed(() =>
      processedTargetDebitsWithOffset.value.filter(
        (debit) => !debit.isOffsetRecord && debit.invoiceAmountPreTax >= 0
      )
    )

    const postMergeTransactions = async (targetId: number) => {
      const params: PostMergeTransactionsParams = {
        target_order_id: targetId,
        debit_ids: sourceDebitsForSave.value.map((debit) => debit.dbId),
      }
      console.log('Post merge transactions params:', params)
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
      sourceDebitsForSave,
      postMergeTransactions,
    }
  }
)
