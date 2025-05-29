<script setup lang="ts">
type Props = {
  text: string
}

const { text } = defineProps<Props>()
</script>

<template>
  <div class="flex justify-center w-80 max-w-full">
    <v-btn
      class="w-full py-4 h-auto"
      size="large"
      color="primaryDark"
      :text="text"
    >
      <template #prepend>
        <v-icon icon="mdi-upload" />
      </template>
    </v-btn>
  </div>
</template>

<style scoped>
:deep(.v-btn__content) {
  @apply text-wrap;
}
</style>
