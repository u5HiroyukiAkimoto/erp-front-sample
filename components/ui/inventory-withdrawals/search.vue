<script setup lang="ts">
const emit = defineEmits(['submit'])
const recordingStart = defineModel<string | Date>('recordingStart', {
  default: '',
})

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <v-row dense>
      <!-- 月選択 -->
      <v-col cols="12" md="4">
        <UiFormMonthSelect
          v-model:start="recordingStart"
          label="検索月選択"
          tooltip="検索月を選択してください"
          placeholder="月を選択"
          :is-clearable="false"
          :emit-on-change="true"
          @change="handleSubmit"
        />
      </v-col>
    </v-row>
  </div>
</template>
