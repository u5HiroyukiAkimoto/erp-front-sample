<script setup lang="ts">
import dayjs from 'dayjs'

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

const reportEditStore = useReportEditStore()
const { hasPendingRecords, pendingRecords } = storeToRefs(reportEditStore)

const constructionFinancialId = computed(() =>
  pendingRecords.value.length > 0 ? pendingRecords.value[0].id : ''
)
</script>

<template>
  <div class="d-flex justify-end align-center gap-3">
    <v-btn
      color="primary"
      variant="elevated"
      prepend-icon="mdi-hammer-wrench"
      :to="`/reports/${orderId}/${year}/${month}/${constructionFinancialId}/inspection/edit`"
      :disabled="!hasPendingRecords"
      size="large"
    >
      仕掛処理をする
    </v-btn>

    <v-btn
      color="primaryDark"
      variant="elevated"
      prepend-icon="mdi-credit-card-outline"
      :to="`/reports/${orderId}/${year}/${month}/${constructionFinancialId}/unpaid/edit`"
      :disabled="!hasPendingRecords"
      size="large"
    >
      未払処理をする
    </v-btn>
  </div>
</template>
