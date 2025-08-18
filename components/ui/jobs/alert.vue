<script setup lang="ts">
import type { JobData } from '~/stores/jobs'

interface Props {
  jobs: JobData[]
  maxVisible?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxVisible: 3,
})

const emit = defineEmits<{
  dismiss: [jobId: string]
}>()

const { getStatusIcon, getStatusColor, getStatusText } = useJobStatusUtils()

// 表示するジョブを制限
const visibleJobs = computed(() => {
  return props.jobs.slice(0, props.maxVisible)
})

// 残りのジョブ数
const remainingCount = computed(() => {
  return Math.max(0, props.jobs.length - props.maxVisible)
})

const handleDismiss = (jobId: string) => {
  emit('dismiss', jobId)
}
</script>

<template>
  <div v-if="jobs.length > 0" class="mb-4 space-y-2">
    <!-- 各ジョブのアラート -->
    <v-alert
      v-for="job in visibleJobs"
      :key="job.jobId"
      :type="
        job.status === 'FAILED'
          ? 'error'
          : job.status === 'COMPLETED'
          ? 'success'
          : 'info'
      "
      variant="tonal"
      closable
      class="pr-12"
      @click:close="handleDismiss(job.jobId)"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <v-icon
            :icon="getStatusIcon(job.status)"
            :color="getStatusColor(job.status)"
            :class="{ 'animate-spin': job.status === 'PROCESSING' }"
            size="small"
          />
          <div>
            <div class="font-medium text-sm">
              {{ job.title }}
            </div>
            <div class="text-xs opacity-80">
              {{ getStatusText(job.status) }}
              <span v-if="job.status === 'FAILED' && job.errorDetail">
                - {{ job.errorDetail }}
              </span>
            </div>
          </div>
        </div>
        <div class="text-xs opacity-60">
          {{ $dayjs(job.updatedAt).format('HH:mm:ss') }}
        </div>
      </div>
    </v-alert>

    <!-- 残りのジョブがある場合の集約表示 -->
    <v-alert
      v-if="remainingCount > 0"
      type="info"
      variant="tonal"
      density="compact"
    >
      <div class="text-sm">他 {{ remainingCount }} 件のジョブが実行中です</div>
    </v-alert>
  </div>
</template>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
