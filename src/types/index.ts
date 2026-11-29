export interface Word {
  id: string
  hanzi: string
  pinyin: string
  vi: string
  en: string
  example_zh: string
  example_pinyin: string
  example_vi: string
  source: string
  level: 1 | 2 | 3
  tags: string[]
}

export interface Topic {
  topic: string
  topic_en: string
  icon: string
  words: Word[]
}

export interface Progress {
  wordId: string
  status: 'new' | 'learning' | 'known'
  reviewCount: number
  nextReview: number // timestamp
  easeFactor: number
}
