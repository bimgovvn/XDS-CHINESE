import type { Progress } from '../types'

const STORAGE_KEY = 'xds-chinese-progress'

export function getProgress(): Record<string, Progress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveProgress(progress: Record<string, Progress>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function markWord(wordId: string, known: boolean) {
  const all = getProgress()
  const existing = all[wordId] || {
    wordId,
    status: 'new' as const,
    reviewCount: 0,
    nextReview: Date.now(),
    easeFactor: 2.5,
  }
  all[wordId] = {
    ...existing,
    status: known ? 'known' : 'learning',
    reviewCount: existing.reviewCount + 1,
    nextReview: known
      ? Date.now() + 24 * 60 * 60 * 1000 * existing.easeFactor
      : Date.now() + 10 * 60 * 1000, // 10 min if not known
    easeFactor: known
      ? Math.min(existing.easeFactor + 0.1, 4.0)
      : Math.max(existing.easeFactor - 0.2, 1.3),
  }
  saveProgress(all)
  return all
}

export function getDueWords(wordIds: string[]): string[] {
  const now = Date.now()
  const all = getProgress()
  return wordIds.filter((id) => {
    const p = all[id]
    if (!p || p.status === 'new') return true
    return p.nextReview <= now
  })
}

export function getStats(wordIds: string[]) {
  const all = getProgress()
  const known = wordIds.filter((id) => all[id]?.status === 'known').length
  const learning = wordIds.filter((id) => all[id]?.status === 'learning').length
  const newWords = wordIds.length - known - learning
  return { total: wordIds.length, known, learning, new: newWords }
}
