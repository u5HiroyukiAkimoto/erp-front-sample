<script setup lang="ts">
type Props = {
  isCompleted?: boolean
}

withDefaults(defineProps<Props>(), {
  isCompleted: false,
})

const route = useRoute()
const reportsId = route.params.id as string
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="primaryDark"
      :to="`/reports/${reportsId}/inspection/edit`"
      :disabled="isCompleted"
    >
      仕掛処理をする
    </v-btn>

    <v-btn
      color="primaryDark"
      :to="`/reports/${reportsId}/unpaid/edit`"
      :disabled="isCompleted"
    >
      未払処理をする
    </v-btn>
  </div>
</template>
