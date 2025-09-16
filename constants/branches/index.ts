export type Branch = {
  code: string
  name: string
}

export const BRANCHES: Branch[] = [
  { code: '001', name: '東京本社' },
  { code: '002', name: '大阪支社' },
]

export type BranchCode = Branch['code']
export type BranchName = Branch['name']
