<script setup lang="ts">
import dayjs from 'dayjs'

const route = useRoute()
const reportsId = route.params.id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

const reportEditStore = useReportEditStore()
const { hasPendingRecords } = storeToRefs(reportEditStore)
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="primaryDark"
      :to="`/reports/${reportsId}/${year}/${month}/inspection/edit`"
      :disabled="!hasPendingRecords"
    >
      仕掛処理をする
    </v-btn>

    <v-btn
      color="primaryDark"
      :to="`/reports/${reportsId}/${year}/${month}/unpaid/edit`"
      :disabled="!hasPendingRecords"
    >
      未払処理をする
    </v-btn>
  </div>
</template>
