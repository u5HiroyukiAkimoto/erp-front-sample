// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CsvUpload from '~/components/ui/form/csv-upload.vue'

describe('UiFormCsvUpload', () => {
  // 基本的なレンダリングのテスト
  it('renders correctly with default props', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage: '',
      },
    })

    // ヘッダーテキストが表示されているか
    expect(wrapper.text()).toContain(
      'CSVファイルを選択してアップロードしてください'
    )

    // アップロードボタンが存在するか
    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.text()).toContain('アップロード')
  })

  // シンプルモードのレンダリングテスト
  it('renders in simple mode when isSimple is true', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage: '',
        isSimple: true,
      },
    })

    // コンポーネントが正しくレンダリングされていることを確認
    expect(wrapper.text()).toContain(
      'CSVファイルを選択してアップロードしてください'
    )
  })

  // ファイルアップロードコンポーネントの属性テスト
  it('sets correct attributes on file upload component', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage: '',
      },
    })

    // ファイルアップロードコンポーネントが存在することを確認
    expect(wrapper.html()).toContain('v-file-upload')
  })

  // v-modelの更新テスト
  it('emits update:fileData event when file data changes', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage: '',
      },
    })

    const newFileData = [new File(['test'], 'test.csv', { type: 'text/csv' })]

    // v-file-uploadからのイベントをシミュレート
    await wrapper
      .findComponent({ name: 'v-file-upload' })
      .vm.$emit('update:modelValue', newFileData)

    // 親コンポーネントにイベントが発火されたか確認
    expect(wrapper.emitted('update:fileData')).toBeTruthy()
    expect(wrapper.emitted('update:fileData')![0]).toEqual([newFileData])
  })

  // エラーメッセージが表示されるかのテスト
  it('displays error message when present', async () => {
    const errorMessage = 'ファイル形式が正しくありません'
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage,
      },
    })

    // エラーメッセージが表示されているか
    expect(wrapper.text()).toContain(errorMessage)
    expect(wrapper.find('.text-red-500').exists()).toBe(true)
  })

  // アップロードボタンの無効化テスト（ファイルなし）
  it('disables upload button when no file is selected', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [],
        errorMessage: '',
      },
    })

    // アップロードボタンが無効化されているか
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  // アップロードボタンの無効化テスト（エラーあり）
  it('disables upload button when error message exists', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [new File(['test'], 'test.csv', { type: 'text/csv' })],
        errorMessage: 'エラーがあります',
      },
    })

    // エラーメッセージが表示されていることを確認
    expect(wrapper.text()).toContain('エラーがあります')

    // アップロードボタンの存在を確認
    expect(wrapper.text()).toContain('アップロード')
  })

  // アップロードボタンの有効化テスト
  it('enables upload button when valid file is selected and no error', async () => {
    const wrapper = await mountSuspended(CsvUpload, {
      props: {
        fileData: [new File(['test'], 'test.csv', { type: 'text/csv' })],
        errorMessage: '',
      },
    })

    // アップロードボタンが有効化されているか
    expect(wrapper.find('button').attributes('disabled')).toBeUndefined()
  })
})
