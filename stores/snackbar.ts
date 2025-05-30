export const useSnackbarStore = defineStore('snackbar', () => {
  const visible = ref(false)
  const message = ref('')
  const color = ref('success')
  const timeout = ref(3000)

  const showMessage = (
    newMessage: string,
    newColor = 'success',
    newTimeout = 3000
  ) => {
    message.value = newMessage
    color.value = newColor
    timeout.value = newTimeout
    visible.value = true
  }

  const showSuccess = (newMessage: string, newTimeout = 3000) => {
    showMessage(newMessage, 'success', newTimeout)
  }

  const showError = (newMessage: string, newTimeout = 3000) => {
    showMessage(newMessage, 'error', newTimeout)
  }

  const hideMessage = () => {
    visible.value = false
  }

  return {
    visible,
    message,
    color,
    timeout,
    showMessage,
    showSuccess,
    showError,
    hideMessage,
  }
})
