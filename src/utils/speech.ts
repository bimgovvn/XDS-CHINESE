import type { Word } from '../types'

export function speak(text: string, lang = 'zh-CN') {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utt = new SpeechSynthesisUtterance(text)
  utt.lang = lang
  utt.rate = 0.85
  window.speechSynthesis.speak(utt)
}

export function speakWord(word: Word) {
  speak(word.hanzi, 'zh-CN')
}
