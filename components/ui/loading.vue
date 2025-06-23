<script setup lang="ts">
type Props = {
  isFetching: boolean
}
const props = withDefaults(defineProps<Props>(), {
  isFetching: false,
})
</script>

<template>
  <v-overlay
    :model-value="props.isFetching"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>
</template>
