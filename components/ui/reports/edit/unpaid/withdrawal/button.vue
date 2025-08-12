<script setup lang="ts">
type Props = {
  isEditable: boolean
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<{
  submit: []
  cancel: []
}>()
</script>

<template>
  <div class="mt-4 flex justify-center gap-4">
    <v-btn
      color="grey"
      variant="outlined"
      min-width="120"
      :disabled="loading"
      @click="emit('cancel')"
    >
      キャンセル
    </v-btn>

    <v-btn
      color="primaryDark"
      min-width="160"
      :disabled="!isEditable"
      :loading="loading"
      type="submit"
      @click="emit('submit')"
    >
      未払いを登録する
    </v-btn>
  </div>
</template>
