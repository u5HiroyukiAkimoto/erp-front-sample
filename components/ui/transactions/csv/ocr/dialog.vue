<script setup lang="ts">
import type {
  OcrCreditConversionRecord,
  OcrDebitConversionRecord,
} from '~/types/ocr'

interface Props {
  type: 'credit' | 'debit'
  data: OcrCreditConversionRecord[] | OcrDebitConversionRecord[]
  convertedCount: number
  errorCount: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  download: []
  close: []
}>()

const title = computed(() =>
  props.type === 'credit' ? '入金データ変換結果' : '出金データ変換結果'
)

const successRate = computed(() => {
  const total = props.convertedCount + props.errorCount
  if (total === 0) return 0
  return Math.round((props.convertedCount / total) * 100)
})

const statusColor = computed(() => {
  if (props.errorCount === 0) return 'success'
  if (props.convertedCount === 0) return 'error'
  return 'warning'
})

const handleDownload = () => {
  emit('download')
}

const handleClose = () => {
  emit('close')
}
</script>

<template>
  <v-dialog :model-value="true" max-width="800" persistent>
    <v-card>
      <v-card-title class="bg-primary text-white d-flex align-center">
        <v-icon class="mr-2">mdi-check-circle</v-icon>
        {{ title }}
      </v-card-title>

      <v-card-text class="pt-4">
        <v-alert :type="statusColor" variant="tonal" class="mb-4">
          <div class="d-flex align-center">
            <v-icon class="mr-2">mdi-information</v-icon>
            <div>
              <div class="text-h6">変換完了</div>
              <div class="text-body-2">
                成功: {{ convertedCount }}件 / エラー: {{ errorCount }}件
                (成功率: {{ successRate }}%)
              </div>
            </div>
          </div>
        </v-alert>

        <div class="mb-4">
          <v-card variant="outlined">
            <v-card-text>
              <div class="d-flex justify-space-between align-center mb-2">
                <span class="font-weight-bold">変換データ件数</span>
                <span class="text-h6">{{ data.length }}件</span>
              </div>

              <v-progress-linear
                :model-value="successRate"
                :color="statusColor"
                height="8"
                rounded
              />
            </v-card-text>
          </v-card>
        </div>

        <v-alert v-if="errorCount > 0" type="warning" variant="tonal">
          <v-icon class="mr-2">mdi-alert</v-icon>
          一部のデータに変換エラーがあります。エラー内容を確認してください。
        </v-alert>

        <v-alert v-else type="success" variant="tonal">
          <v-icon class="mr-2">mdi-check</v-icon>
          全てのデータが正常に変換されました。CSVファイルをダウンロードできます。
        </v-alert>
      </v-card-text>

      <v-card-actions class="px-4 pb-4">
        <v-btn color="grey" variant="text" @click="handleClose"> 閉じる </v-btn>
        <v-spacer />
        <v-btn
          color="primary"
          variant="elevated"
          :disabled="data.length === 0"
          @click="handleDownload"
        >
          <v-icon class="mr-2">mdi-download</v-icon>
          CSVダウンロード
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
