<script setup lang="ts">
import type { CommonItem as UiOrdersEditTableCommonItem } from '~/components/ui/orders/edit/form.vue'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// サンプルデータ
const commonItems: UiOrdersEditTableCommonItem = reactive({
  orderId: '123',
  siteId: '12345',
  constructionName: '工事名工事名',
})
</script>

<template>
  <form>
    <UiOrdersEditForm v-model:common-items="commonItems" :is-editable />
  </form>
</template>
