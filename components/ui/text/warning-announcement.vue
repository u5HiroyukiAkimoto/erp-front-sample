<script setup lang="ts">
type Props = {
  text: string
  hasIcon?: boolean | undefined
}

const { text, hasIcon } = defineProps<Props>()
</script>

<template>
  <div class="flex justify-center p-4">
    <div class="flex align-center w-full p-5 border-2 border-danger rounded-md">
      <v-icon v-if="hasIcon" color="yellow-darken-2" size="large" class="mr-4"
        >mdi-alert</v-icon
      >
      <div class="text-danger text-sm font-bold">{{ text }}</div>
    </div>
  </div>
</template>
