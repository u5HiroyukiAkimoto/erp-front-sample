<script setup lang="ts">
import dayjs from 'dayjs'
const reportEditStore = useReportEditStore()
const { hasPendingRecords } = storeToRefs(reportEditStore)

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()
</script>

<template>
  <div class="d-flex justify-end align-center gap-3">
    <v-btn
      color="primaryDark"
      variant="elevated"
      prepend-icon="mdi-hammer-wrench"
      :to="`/reports/${orderId}/${year}/${month}/inspection/edit`"
      :disabled="!hasPendingRecords"
    >
      仕掛処理をする
    </v-btn>

    <v-btn
      color="primaryDark"
      variant="elevated"
      prepend-icon="mdi-credit-card-outline"
      :to="`/reports/${orderId}/${year}/${month}/unpaid/edit`"
      :disabled="!hasPendingRecords"
    >
      未払処理をする
    </v-btn>
  </div>
</template>
