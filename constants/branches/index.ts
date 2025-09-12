export type Branch = {
  code: string
  name: string
}
export const BRANCHES: Branch[] = []

export type BranchCode = Branch['code']
export type BranchName = Branch['name']
