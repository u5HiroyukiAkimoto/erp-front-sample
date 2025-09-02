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
  <div class="flex justify-center gap-4">
    <v-btn variant="outlined" :disabled="loading" @click="emit('cancel')">
      キャンセル
    </v-btn>

    <v-btn
      color="primaryDark"
      :disabled="!isEditable"
      :loading
      type="submit"
      @click="emit('submit')"
    >
      引き去りを登録する
    </v-btn>
  </div>
</template>
