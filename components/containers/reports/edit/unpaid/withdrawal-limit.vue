<script setup lang="ts">
interface Props {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})
</script>

<template>
  <UiReportsEditUnpaidWithdrawalLimit :loading="loading" />
</template>
