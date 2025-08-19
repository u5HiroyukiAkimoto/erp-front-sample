<script setup lang="ts">
const emit = defineEmits(['submit'])

const recordingStart = defineModel<string | null>('recordingStart', {
  default: null,
})

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <v-form @submit.prevent="handleSubmit">
      <v-row dense>
        <!-- 月選択 -->
        <v-col cols="12" md="4">
          <UiFormMonthSelect
            v-model="recordingStart"
            label="検索月選択"
            tooltip="検索月を選択してください"
            placeholder="月を選択"
            :is-clearable="false"
            :emit-on-change="true"
            @change="handleSubmit"
          />
        </v-col>
      </v-row>
    </v-form>
  </div>
</template>
