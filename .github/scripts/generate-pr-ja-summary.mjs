#!/usr/bin/env node
/**
 * Simple heuristic Japanese PR summary generator without external AI.
 * - Collect commits for the PR
 * - Derive title (first conventional commit or fallback to first commit line)
 * - Create categorized change bullets (feat/fix/chore/docs/refactor/test/other)
 * - Produce Japanese description skeleton
 *
 * If you later want AI, you can insert OpenAI / GitHub Models call where indicated.
 */
import { execSync } from 'node:child_process'

function sh(cmd) {
  return execSync(cmd, { stdio: ['pipe', 'pipe', 'ignore'] })
    .toString()
    .trim()
}

const repo = process.env.REPO
const pr = process.env.PR_NUMBER
if (!repo || !pr) {
  console.error('REPO or PR_NUMBER env missing')
  process.exit(1)
}

// Fetch commits via gh api
let commitsJson = '[]'
try {
  commitsJson = sh(`gh api repos/${repo}/pulls/${pr}/commits`)
} catch {
  console.error('Failed to get commits')
  process.exit(1)
}

let commits = []
try {
  commits = JSON.parse(commitsJson)
} catch {
  console.error('JSON parse error')
  process.exit(1)
}

if (commits.length === 0) {
  console.log('# 変更概要\n\nコミットがまだ存在しません。')
  process.exit(0)
}

const messages = commits.map((c) => c.commit.message.split('\n')[0])

// Title heuristic
let mainTitle = messages[0]
const conventional = messages.find((m) => /^[a-z]+\([^)]*\)?!?:/.test(m))
if (conventional) mainTitle = conventional

// Categorize
const buckets = {
  feat: [],
  fix: [],
  chore: [],
  docs: [],
  refactor: [],
  test: [],
  perf: [],
  style: [],
  ci: [],
  other: [],
}
for (const m of messages) {
  const match = m.match(/^([a-z]+)(\([^)]*\))?!?:\s*(.*)$/)
  if (match) {
    const type = match[1]
    const rest = match[3] || ''
    if (buckets[type]) buckets[type].push(rest || m)
    else buckets.other.push(m)
  } else {
    buckets.other.push(m)
  }
}

function section(label, arr) {
  if (!arr.length) return ''
  return `### ${label}\n` + arr.map((v) => `- ${v}`).join('\n') + '\n\n'
}

// Diff stats for context
let diffStat = ''
try {
  // Use head SHA of PR for diff vs base
  const baseRef = sh(`gh api repos/${repo}/pulls/${pr} --jq '.base.sha'`)
  const headRef = sh(`gh api repos/${repo}/pulls/${pr} --jq '.head.sha'`)
  diffStat = sh(
    `git fetch origin ${baseRef} ${headRef} >/dev/null 2>&1 || true; git diff --shortstat ${baseRef} ${headRef}`
  )
} catch {
  diffStat = ''
}

const body = []
body.push(`# PR要約\n`)
body.push(`**暫定タイトル候補:** ${mainTitle}`)
body.push('\n')
body.push('## 目的 / 背景\n(ここに背景を記述してください)\n')
body.push('## 変更概要\n')
// 集計サマリー: 種別ごとの件数
const typeLabels = {
  feat: '新機能',
  fix: '修正',
  perf: '性能',
  refactor: 'リファクタ',
  test: 'テスト',
  docs: 'ドキュメント',
  style: 'スタイル',
  chore: '雑務',
  ci: 'CI',
  other: 'その他',
}
const countsLine = Object.entries(buckets)
  .filter(([, arr]) => arr.length)
  .map(([k, arr]) => `${typeLabels[k] ?? k}:${arr.length}`)
  .join(', ')
if (countsLine) {
  body.push(`### サマリー\n${countsLine}\n\n`)
}
// コミット一覧（重複行は1回のみ表示）
const uniqueMessages = [...new Set(messages)]
body.push('### コミット一覧\n')
body.push(uniqueMessages.map((m) => `- ${m}`).join('\n') + '\n\n')
body.push(section('新機能 (feat)', buckets.feat))
body.push(section('不具合修正 (fix)', buckets.fix))
body.push(section('パフォーマンス (perf)', buckets.perf))
body.push(section('リファクタ (refactor)', buckets.refactor))
body.push(section('テスト (test)', buckets.test))
body.push(section('ドキュメント (docs)', buckets.docs))
body.push(section('スタイル (style)', buckets.style))
body.push(section('CI (ci)', buckets.ci))
body.push(section('その他', buckets.other))
body.push('## 影響範囲 / リスク\n(影響範囲 / 互換性 / マイグレーション)\n')
body.push(
  '## 確認項目\n- [ ] ビルド成功\n- [ ] テスト通過\n- [ ] UI確認 (必要な場合)\n'
)
if (diffStat) body.push(`## 差分統計\n${diffStat}\n`)
body.push('---\n_この要約は自動生成 (AI未使用) です。適宜編集してください。_\n')

process.stdout.write(body.join('\n'))
