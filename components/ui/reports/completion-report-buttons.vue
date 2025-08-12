<script setup lang="ts">
type Props = {
  saveDisabled?: boolean
  canselDisabled?: boolean
}

withDefaults(defineProps<Props>(), {
  saveDisabled: true,
  canselDisabled: true,
})
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn
      color="success"
      variant="flat"
      prepend-icon="mdi-pencil"
      class="mr-4"
      :disabled="saveDisabled"
    >
      完成報告する
    </v-btn>
    <v-btn
      color="success"
      variant="flat"
      prepend-icon="mdi-pencil"
      :disabled="canselDisabled"
    >
      完成報告を取り消す
    </v-btn>
  </div>
</template>
