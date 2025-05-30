<script setup lang="ts">
type Props = {
  text: string
  href?: string
  color?: string
  isTargetBlank?: boolean
}

const { text, href, color, isTargetBlank } = defineProps<Props>()
</script>

<template>
  <div class="flex justify-center w-80 max-w-full">
    <v-btn
      class="w-full py-4 h-auto"
      size="large"
      :color="color ? color : 'primaryDark'"
      :text="text"
      :href="href"
      :target="!isTargetBlank ? '_self' : '_blank'"
    >
      <template v-if="isTargetBlank" #append>
        <v-icon icon="mdi-open-in-new" />
      </template>
    </v-btn>
  </div>
</template>

<style scoped>
:deep(.v-btn__content) {
  @apply text-wrap;
}
</style>
