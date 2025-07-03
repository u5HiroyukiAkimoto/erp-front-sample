import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useAuthValidation } from '~/composables/auth/use-auth-validation'

describe('useAuthValidation', () => {
  const {
    emailRules,
    basicPasswordRules,
    newPasswordRules,
    nameRules,
    codeRules,
    strongPasswordRules,
    createConfirmPasswordRules,
  } = useAuthValidation()

  describe('emailRules', () => {
    it('空文字の場合はエラーメッセージを返す', () => {
      const result = emailRules[0]('')
      expect(result).toBe('メールアドレスは必須です')
    })

    it('有効なメールアドレスの場合はtrueを返す', () => {
      const result1 = emailRules[0]('test@example.com')
      const result2 = emailRules[1]('test@example.com')
      expect(result1).toBe(true)
      expect(result2).toBe(true)
    })

    it('無効なメールアドレスの場合はエラーメッセージを返す', () => {
      const invalidEmails = ['invalid', 'test@', '@example.com', 'test.example.com']
      
      invalidEmails.forEach(email => {
        const result = emailRules[1](email)
        expect(result).toBe('有効なメールアドレスを入力してください')
      })
    })
  })

  describe('basicPasswordRules', () => {
    it('空文字の場合はエラーメッセージを返す', () => {
      const result = basicPasswordRules[0]('')
      expect(result).toBe('パスワードは必須です')
    })

    it('6文字未満の場合はエラーメッセージを返す', () => {
      const result = basicPasswordRules[1]('12345')
      expect(result).toBe('パスワードは6文字以上で入力してください')
    })

    it('6文字以上の場合はtrueを返す', () => {
      const result1 = basicPasswordRules[0]('123456')
      const result2 = basicPasswordRules[1]('123456')
      expect(result1).toBe(true)
      expect(result2).toBe(true)
    })
  })

  describe('newPasswordRules', () => {
    it('空文字の場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[0]('')
      expect(result).toBe('新しいパスワードは必須です')
    })

    it('8文字未満の場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[1]('1234567')
      expect(result).toBe('パスワードは8文字以上で入力してください')
    })

    it('大文字が含まれていない場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[2]('password123!')
      expect(result).toBe('パスワードには大文字を含む必要があります')
    })

    it('小文字が含まれていない場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[3]('PASSWORD123!')
      expect(result).toBe('パスワードには小文字を含む必要があります')
    })

    it('数字が含まれていない場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[4]('Password!')
      expect(result).toBe('パスワードには数字を含む必要があります')
    })

    it('記号が含まれていない場合はエラーメッセージを返す', () => {
      const result = newPasswordRules[5]('Password123')
      expect(result).toBe('パスワードには記号を含む必要があります')
    })

    it('すべての要件を満たす場合はtrueを返す', () => {
      const validPassword = 'Password123!'
      const results = newPasswordRules.map(rule => rule(validPassword))
      results.forEach(result => {
        expect(result).toBe(true)
      })
    })

    it('様々な記号でバリデーションが通る', () => {
      const passwordsWithSymbols = [
        'Password123!',
        'Password123@',
        'Password123#',
        'Password123$',
        'Password123%',
        'Password123^',
        'Password123&',
        'Password123*',
      ]

      passwordsWithSymbols.forEach(password => {
        const result = newPasswordRules[5](password)
        expect(result).toBe(true)
      })
    })
  })

  describe('strongPasswordRules', () => {
    it('newPasswordRulesと同じ動作をする', () => {
      expect(strongPasswordRules).toBe(newPasswordRules)
    })
  })

  describe('nameRules', () => {
    it('空文字の場合はエラーメッセージを返す', () => {
      const result = nameRules[0]('')
      expect(result).toBe('名前は必須です')
    })

    it('2文字未満の場合はエラーメッセージを返す', () => {
      const result = nameRules[1]('a')
      expect(result).toBe('名前は2文字以上で入力してください')
    })

    it('2文字以上の場合はtrueを返す', () => {
      const result1 = nameRules[0]('田中')
      const result2 = nameRules[1]('田中')
      expect(result1).toBe(true)
      expect(result2).toBe(true)
    })

    it('日本語の名前でバリデーションが通る', () => {
      const japaneseNames = ['田中太郎', '佐藤花子', 'やまだ', 'ヤマダ']
      
      japaneseNames.forEach(name => {
        const result1 = nameRules[0](name)
        const result2 = nameRules[1](name)
        expect(result1).toBe(true)
        expect(result2).toBe(true)
      })
    })
  })

  describe('codeRules', () => {
    it('空文字の場合はエラーメッセージを返す', () => {
      const result = codeRules[0]('')
      expect(result).toBe('確認コードは必須です')
    })

    it('6文字未満の場合はエラーメッセージを返す', () => {
      const result = codeRules[1]('12345')
      expect(result).toBe('確認コードは6文字以上で入力してください')
    })

    it('数字以外が含まれている場合はエラーメッセージを返す', () => {
      const invalidCodes = ['123abc', 'abcdef', '123-45', '123 45']
      
      invalidCodes.forEach(code => {
        const result = codeRules[2](code)
        expect(result).toBe('確認コードは数字のみで入力してください')
      })
    })

    it('6文字以上の数字のみの場合はtrueを返す', () => {
      const validCodes = ['123456', '1234567', '000000', '999999']
      
      validCodes.forEach(code => {
        const result1 = codeRules[0](code)
        const result2 = codeRules[1](code)
        const result3 = codeRules[2](code)
        expect(result1).toBe(true)
        expect(result2).toBe(true)
        expect(result3).toBe(true)
      })
    })
  })

  describe('createConfirmPasswordRules', () => {
    it('パスワード確認が空文字の場合はエラーメッセージを返す', () => {
      const originalPassword = ref('Password123!')
      const confirmPasswordRules = createConfirmPasswordRules(originalPassword)
      
      const result = confirmPasswordRules.value[0]('')
      expect(result).toBe('パスワード確認は必須です')
    })

    it('パスワードが一致しない場合はエラーメッセージを返す', () => {
      const originalPassword = ref('Password123!')
      const confirmPasswordRules = createConfirmPasswordRules(originalPassword)
      
      const result = confirmPasswordRules.value[1]('DifferentPassword!')
      expect(result).toBe('パスワードが一致しません')
    })

    it('パスワードが一致する場合はtrueを返す', () => {
      const originalPassword = ref('Password123!')
      const confirmPasswordRules = createConfirmPasswordRules(originalPassword)
      
      const result1 = confirmPasswordRules.value[0]('Password123!')
      const result2 = confirmPasswordRules.value[1]('Password123!')
      expect(result1).toBe(true)
      expect(result2).toBe(true)
    })

    it('元のパスワードが変更されても正しく動作する', () => {
      const originalPassword = ref('Password123!')
      const confirmPasswordRules = createConfirmPasswordRules(originalPassword)
      
      // 元のパスワードを変更
      originalPassword.value = 'NewPassword456@'
      
      // 古いパスワードでは一致しない
      const result1 = confirmPasswordRules.value[1]('Password123!')
      expect(result1).toBe('パスワードが一致しません')
      
      // 新しいパスワードでは一致する
      const result2 = confirmPasswordRules.value[1]('NewPassword456@')
      expect(result2).toBe(true)
    })

    it('computedが正しく動作する', () => {
      const originalPassword = ref('Password123!')
      const confirmPasswordRules = createConfirmPasswordRules(originalPassword)
      
      // computedが返されることを確認
      expect(confirmPasswordRules.value).toBeInstanceOf(Array)
      expect(confirmPasswordRules.value).toHaveLength(2)
    })
  })

  describe('エッジケース', () => {
    it('null値でもエラーにならない（nullish値はfalsyとして扱われる）', () => {
      const nullValue = null as unknown as string
      
      // 必須チェックではfalsyなのでエラーメッセージが返される
      expect(emailRules[0](nullValue)).toBe('メールアドレスは必須です')
      expect(basicPasswordRules[0](nullValue)).toBe('パスワードは必須です')
      expect(newPasswordRules[0](nullValue)).toBe('新しいパスワードは必須です')
      expect(nameRules[0](nullValue)).toBe('名前は必須です')
      expect(codeRules[0](nullValue)).toBe('確認コードは必須です')
    })

    it('undefined値でもエラーにならない', () => {
      const undefinedValue = undefined as unknown as string
      
      expect(emailRules[0](undefinedValue)).toBe('メールアドレスは必須です')
      expect(basicPasswordRules[0](undefinedValue)).toBe('パスワードは必須です')
      expect(newPasswordRules[0](undefinedValue)).toBe('新しいパスワードは必須です')
      expect(nameRules[0](undefinedValue)).toBe('名前は必須です')
      expect(codeRules[0](undefinedValue)).toBe('確認コードは必須です')
    })

    it('非常に長い文字列でも動作する', () => {
      const longString = 'a'.repeat(1000)
      const longEmail = `${longString}@example.com`
      const longPassword = `Password123!${'a'.repeat(1000)}`
      
      // 長い文字列でも基本的なバリデーションは通る
      expect(emailRules[1](longEmail)).toBe(true)
      expect(basicPasswordRules[1](longPassword)).toBe(true)
      expect(nameRules[1](longString)).toBe(true)
    })
  })
})
