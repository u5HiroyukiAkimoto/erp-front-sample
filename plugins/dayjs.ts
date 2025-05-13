import dayjs from 'dayjs'

export default defineNuxtPlugin(() => {
  return {
    provide: {
      dayjs: (date: string) => dayjs(date).locale('ja'),
    },
  }
})
