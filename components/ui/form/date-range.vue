<script setup lang="ts">
import dayjs from 'dayjs'

interface Props {
  label: string
  tooltip?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM/DD',
})

const startValue = defineModel<Date | string | null>('start', {
  default: null,
})
const endValue = defineModel<Date | string | null>('end', {
  default: null,
})

const endDateErrorMessage = ref<string | null>(null)
const showErrorPopup = ref(false)
let errorTimeout: ReturnType<typeof setTimeout> | null = null

const validateEndDate = (): boolean | string => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
    errorTimeout = null
  }
  if (startValue.value && endValue.value) {
    if (dayjs(endValue.value).isBefore(dayjs(startValue.value))) {
      const msg = '終了日は開始日より後の日付を選択してください。'
      endDateErrorMessage.value = msg
      showErrorPopup.value = true
      errorTimeout = setTimeout(() => {
        showErrorPopup.value = false
        endDateErrorMessage.value = null
      }, 3000)
      return msg
    }
  }
  endDateErrorMessage.value = null
  showErrorPopup.value = false
  return true
}
</script>

<template>
  <label class="text-gray text-sm w-full">
    <span>{{ props.label }}</span>
    <v-tooltip v-if="props.tooltip" location="top" :text="props.tooltip">
      <template #activator="{ props: tooltipActivatorProps }">
        <font-awesome-icon
          v-bind="tooltipActivatorProps"
          :icon="['fas', 'question-circle']"
          class="text-gray-400 ml-1 hover:text-gray-600"
        />
      </template>
    </v-tooltip>

    <div class="flex items-center gap-2 mt-1">
      <v-date-input
        v-model="startValue"
        bg-color="white"
        prepend-icon=""
        color="primaryDark"
        variant="outlined"
        density="compact"
        :placeholder="props.placeholder"
        hide-details="auto"
      />
      <span class="mx-2">〜</span>
      <v-menu
        v-model="showErrorPopup"
        :close-on-content-click="false"
        location="bottom end"
        offset="5"
        :disabled="!endDateErrorMessage"
        :scrim="false"
        :persistent="false"
      >
        <template #activator="{ props: menuActivatorProps }">
          <v-date-input
            v-model="endValue"
            v-bind="menuActivatorProps"
            bg-color="white"
            prepend-icon=""
            color="primaryDark"
            variant="outlined"
            density="compact"
            :placeholder="props.placeholder"
            :rules="[validateEndDate]"
            :error="!!endDateErrorMessage"
            hide-details="auto"
          />
        </template>
        <v-sheet
          v-if="endDateErrorMessage"
          rounded="lg"
          border
          color="error"
          class="pa-2"
          style="max-width: 300px; font-size: 0.875rem"
        >
          {{ endDateErrorMessage }}
        </v-sheet>
      </v-menu>
    </div>
  </label>
</template>
