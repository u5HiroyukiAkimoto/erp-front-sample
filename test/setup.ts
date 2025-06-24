import { config } from '@vue/test-utils'

// FontAwesome iconコンポーネントをモック
config.global.stubs = {
  'font-awesome-icon': {
    name: 'FontAwesomeIcon',
    template:
      '<i class="font-awesome-icon" data-testid="font-awesome-icon" :icon="icon" v-bind="$attrs"><slot /></i>',
    props: ['icon'],
  },
  'v-tooltip': {
    name: 'VTooltip',
    template:
      '<div class="v-tooltip"><slot name="activator" :props="{}"/><slot /></div>',
    props: ['text', 'location'],
  },
}

// コンポーネントを登録
config.global.components = {
  'font-awesome-icon': {
    name: 'FontAwesomeIcon',
    template:
      '<i class="font-awesome-icon" data-testid="font-awesome-icon" :icon="icon" v-bind="$attrs"><slot /></i>',
    props: ['icon'],
  },
}

// Vue warn messages を抑制
const originalWarn = console.warn
console.warn = (message, ...args) => {
  // FontAwesome関連の警告を除外
  if (
    typeof message === 'string' &&
    message.includes('Failed to resolve component: font-awesome-icon')
  ) {
    return
  }
  originalWarn(message, ...args)
}
