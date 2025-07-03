/**
 * 認証関連のバリデーションルールを提供するcomposable
 */
export const useAuthValidation = () => {
  /**
   * メールアドレスのバリデーションルール
   */
  const emailRules = [
    (v: string) => !!v || 'メールアドレスは必須です',
    (v: string) =>
      /.+@.+\..+/.test(v) || '有効なメールアドレスを入力してください',
  ]

  /**
   * 基本パスワードのバリデーションルール（ログイン用）
   */
  const basicPasswordRules = [
    (v: string) => !!v || 'パスワードは必須です',
    (v: string) =>
      (v && v.length >= 6) || 'パスワードは6文字以上で入力してください',
  ]

  /**
   * 新しいパスワードのバリデーションルール（セキュアなパスワード用）
   */
  const newPasswordRules = [
    (v: string) => !!v || '新しいパスワードは必須です',
    (v: string) =>
      (v && v.length >= 8) || 'パスワードは8文字以上で入力してください',
    (v: string) =>
      /[A-Z]/.test(v) || 'パスワードには大文字を含む必要があります',
    (v: string) =>
      /[a-z]/.test(v) || 'パスワードには小文字を含む必要があります',
    (v: string) => /[0-9]/.test(v) || 'パスワードには数字を含む必要があります',
    (v: string) =>
      /[^A-Za-z0-9]/.test(v) || 'パスワードには記号を含む必要があります',
  ]

  /**
   * パスワード確認のバリデーションルールを生成する関数
   * @param originalPassword - 元のパスワードのref
   */
  const createConfirmPasswordRules = (originalPassword: Ref<string>) => {
    return computed(() => [
      (v: string) => !!v || 'パスワード確認は必須です',
      (v: string) => v === originalPassword.value || 'パスワードが一致しません',
    ])
  }

  /**
   * 名前のバリデーションルール
   */
  const nameRules = [
    (v: string) => !!v || '名前は必須です',
    (v: string) => (v && v.length >= 2) || '名前は2文字以上で入力してください',
  ]

  /**
   * 確認コードのバリデーションルール
   */
  const codeRules = [
    (v: string) => !!v || '確認コードは必須です',
    (v: string) =>
      (v && v.length >= 6) || '確認コードは6文字以上で入力してください',
    (v: string) =>
      /^[0-9]+$/.test(v) || '確認コードは数字のみで入力してください',
  ]

  // エイリアス
  const strongPasswordRules = newPasswordRules

  return {
    // バリデーションルール
    emailRules,
    basicPasswordRules,
    newPasswordRules,
    nameRules,
    codeRules,
    strongPasswordRules,

    // 動的ルール生成
    createConfirmPasswordRules,
  }
}
