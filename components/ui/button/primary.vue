<script setup lang="ts">
type Props = {
  text: string
  href?: string
  isTargetBlank?: boolean
}

const { text, href, isTargetBlank } = defineProps<Props>()
</script>

<template>
  <div><v-btn>test button</v-btn></div>
</template>
