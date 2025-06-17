<script setup lang="ts">
export type CommonItem = {
  orderId: string
  siteId: string
  constructionName: string
}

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

type Props = {
  items: Item[]
  isEditable?: boolean
}

type Emit = {
  click: [item: Item]
}

const commonItems = defineModel<CommonItem>('commonItems', {
  default: () => ({
    orderId: '',
    siteId: '',
    constructionName: '',
  }),
})

const { items, isEditable } = defineProps<Props>()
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
  <div>
    <v-data-table
      hide-default-header
      hide-default-body
      hide-default-footer
      class="border-t border-b"
    >
      <template #tbody>
        <tbody>
          <tr>
            <td class="w-[200px] bg-primary-light">
              <span>オーダーID</span>
              <v-tooltip
                v-if="isEditable"
                location="top"
                text="オーダーIDを入力してください"
              >
                <template #activator="{ props: tooltipProps }">
                  <font-awesome-icon
                    v-bind="tooltipProps"
                    :icon="['fas', 'question-circle']"
                    class="text-gray-400 ml-1 hover:text-gray-600"
                  />
                </template>
              </v-tooltip>
            </td>
            <td>
              <UiFormTextFieldOnly
                v-model="commonItems.orderId"
                :is-editable
                :required="isEditable"
                placeholder="オーダーIDを入力してください"
              />
            </td>
            <td class="w-[200px] bg-primary-light">
              <span>サイトID</span>
              <v-tooltip
                v-if="isEditable"
                location="top"
                text="サイトIDを入力してください"
              >
                <template #activator="{ props: tooltipProps }">
                  <font-awesome-icon
                    v-bind="tooltipProps"
                    :icon="['fas', 'question-circle']"
                    class="text-gray-400 ml-1 hover:text-gray-600"
                  />
                </template>
              </v-tooltip>
            </td>
            <td>
              <UiFormTextFieldOnly
                v-model="commonItems.siteId"
                :is-editable
                :required="isEditable"
                placeholder="サイトIDを入力してください"
              />
            </td>
          </tr>
          <tr>
            <td class="w-[200px] bg-primary-light">
              <span>工事名</span>
              <v-tooltip
                v-if="isEditable"
                location="top"
                text="工事名を入力してください"
              >
                <template #activator="{ props: tooltipProps }">
                  <font-awesome-icon
                    v-bind="tooltipProps"
                    :icon="['fas', 'question-circle']"
                    class="text-gray-400 ml-1 hover:text-gray-600"
                  />
                </template>
              </v-tooltip>
            </td>
            <td colspan="3">
              <UiFormTextFieldOnly
                v-model="commonItems.constructionName"
                :is-editable
                :required="isEditable"
                placeholder="工事名を入力してください"
              />
            </td>
          </tr>
        </tbody>
      </template>
    </v-data-table>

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
  </div>
</template>
