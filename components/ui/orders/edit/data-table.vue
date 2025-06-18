<script setup lang="ts">
// export type CommonItem = {
//   orderId: string
//   siteId: string
//   constructionName: string
// }

export type Item = {
  transaction: string
  partnerName: string
  january: string
  february: string
  march: string
  april: string
  may: string
  june: string
  july: string
  august: string
  september: string
  october: string
  november: string
  december: string
}

// 詳細モーダル実装時に内容増える想定なので置きのまま
type Props = {
  items: Item[]
}

type Emit = {
  click: [item: Item]
}

const { items } = defineProps<Props>()
const emit = defineEmits<Emit>()
const headers = [
  {
    title: '取引',
    value: 'transaction',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap min-w-[60px]' },
  },
  {
    title: '取引先名',
    value: 'partnerName',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap min-w-[140px]' },
  },
  {
    title: '1月',
    value: 'january',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '2月',
    value: 'february',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '3月',
    value: 'march',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '4月',
    value: 'april',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '5月',
    value: 'may',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '6月',
    value: 'june',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '7月',
    value: 'july',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '8月',
    value: 'august',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '9月',
    value: 'september',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '10月',
    value: 'october',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '11月',
    value: 'november',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '12月',
    value: 'december',
    // sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
] as const

const onClickSelect = (item: Item) => {
  emit('click', item)
}
</script>

<template>
  <v-data-table
    :items
    :headers
    class="max-h-[600px]"
    hover
    fixed-header
    item-selectable
    hide-default-footer
    @click:row="onClickSelect"
  />
</template>
