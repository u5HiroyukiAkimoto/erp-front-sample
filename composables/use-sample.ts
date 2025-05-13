// sample
export const useHello = (date: string) => {
  const nuxtApp = useNuxtApp()
  return nuxtApp.$dayjs(date).format('YYYY-MM-DD HH:mm:ss')
}
