import { describe, it, expect } from 'vitest'
import { useQueryToString } from '../use-query-to-string'

describe('useQueryToString', () => {
  const { processedQuery } = useQueryToString()

  describe('processedQuery', () => {
    it('undefinedを渡すとundefinedを返す', () => {
      const result = processedQuery(undefined)
      expect(result).toBeUndefined()
    })

    it('空のオブジェクトを渡すと空のオブジェクトを返す', () => {
      const result = processedQuery({})
      expect(result).toEqual({})
    })

    it('文字列値を正しく処理する', () => {
      const query = { name: 'test', category: 'sample' }
      const result = processedQuery(query)
      expect(result).toEqual({ name: 'test', category: 'sample' })
    })

    it('数値を正しく処理する', () => {
      const query = { id: 123, count: 0 }
      const result = processedQuery(query)
      expect(result).toEqual({ id: 123, count: 0 })
    })

    it('真偽値を正しく処理する', () => {
      const query = { active: true, disabled: false }
      const result = processedQuery(query)
      expect(result).toEqual({ active: true, disabled: false })
    })

    it('配列をカンマ区切りの文字列に変換する', () => {
      const query = { tags: ['tag1', 'tag2', 'tag3'] }
      const result = processedQuery(query)
      expect(result).toEqual({ tags: 'tag1,tag2,tag3' })
    })

    it('空配列を空文字列に変換する', () => {
      const query = { tags: [] }
      const result = processedQuery(query)
      expect(result).toEqual({ tags: '' })
    })

    it('数値配列をカンマ区切りの文字列に変換する', () => {
      const query = { ids: [1, 2, 3] }
      const result = processedQuery(query)
      expect(result).toEqual({ ids: '1,2,3' })
    })

    it('混合型のプロパティを正しく処理する', () => {
      const query = {
        name: 'test',
        id: 123,
        active: true,
        tags: ['tag1', 'tag2'],
        categories: [],
      }
      const result = processedQuery(query)
      expect(result).toEqual({
        name: 'test',
        id: 123,
        active: true,
        tags: 'tag1,tag2',
        categories: '',
      })
    })
  })
})
