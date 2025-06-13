<script setup lang="ts">
import { ref, watch } from 'vue'
import dayjs from 'dayjs'

interface Props {
  label: string
  tooltip?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM',
})

// v-model 用
const modelValue = defineModel<Date | string | null>()

// 表示用フォーマッタ
const format = (date: Date | string | null) => {
  if (!date) return ''
  return dayjs(date).format('YYYY/MM')
}

// メニューの開閉
const menu = ref(false)
// テキストフィールドに表示する YYYY/MM
const display = ref(format(modelValue))
// 年・月の選択 state
const year = ref<number>(
  modelValue.value
    ? new Date(modelValue as Date).getFullYear()
    : new Date().getFullYear()
)
const month = ref<number>(
  modelValue.value
    ? new Date(modelValue as Date).getMonth() + 1
    : new Date().getMonth() + 1
)

// 月を選んだら modelValue に Date をセットしてメニューを閉じる
function onSelect(m: number) {
  const d = new Date(year.value, m - 1, 1)
  display.value = format(d)
  // defineModel のリアクティブ代入
  modelValue.value = d
  menu.value = false
}

// 親から modelValue が変わってきたときにも同期
watch(modelValue, (val) => {
  if (val) {
    const d = new Date(val as Date)
    year.value = d.getFullYear()
    month.value = d.getMonth() + 1
    display.value = format(d)
  } else {
    display.value = ''
  }
})
</script>

<template>
  <label class="text-gray text-sm w-full">
    <span>{{ props.label }}</span>
    <v-tooltip v-if="props.tooltip" location="top" :text="props.tooltip">
      <template #activator="{ props: tooltipProps }">
        <font-awesome-icon
          v-bind="tooltipProps"
          :icon="['fas', 'question-circle']"
          class="text-gray-400 ml-1 hover:text-gray-600"
        />
      </template>
    </v-tooltip>

    <v-menu
      v-model="menu"
      :close-on-content-click="false"
      offset-y
      max-width="300"
    >
      <template #activator="{ props: menuProps }">
        <v-text-field
          v-bind="menuProps"
          v-model="display"
          :placeholder="props.placeholder"
          readonly
          bg-color="white"
          prepend-icon=""
          color="primaryDark"
          variant="outlined"
          density="compact"
        />
      </template>

      <v-date-picker-months
        v-model:year="year"
        v-model:month="month"
        color="primaryDark"
        locale="ja-JP"
        @update:month="onSelect"
      />
    </v-menu>
  </label>
</template>
