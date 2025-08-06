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
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="primaryDark"
      :to="`/reports/${orderId}/${year}/${month}/${constructionFinancialId}/inspection/edit`"
      :disabled="!hasPendingRecords"
    >
      仕掛処理をする
    </v-btn>

    <v-btn
      color="primaryDark"
      :to="`/reports/${orderId}/${year}/${month}/${constructionFinancialId}/inspection/edit?isOutsourcing=true`"
      :disabled="!hasPendingRecords"
    >
      未払処理をする
    </v-btn>
  </div>
</template>
