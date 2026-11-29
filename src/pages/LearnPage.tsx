import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Flashcard from '../components/Flashcard'
import { ALL_TOPICS, getAllWords } from '../data'
import { markWord } from '../utils/progress'

export default function LearnPage() {
  const [params] = useSearchParams()
  const topicName = params.get('topic')

  const words = useMemo(() => {
    if (topicName) {
      const topic = ALL_TOPICS.find((t) => t.topic === topicName)
      return topic?.words ?? []
    }
    return getAllWords()
  }, [topicName])

  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(false)

  const word = words[index]

  const handleKnown = () => {
    markWord(word.id, true)
    next()
  }
  const handleUnknown = () => {
    markWord(word.id, false)
    next()
  }
  const next = () => {
    if (index + 1 >= words.length) setDone(true)
    else setIndex(index + 1)
  }

  if (!words.length) return (
    <div className="p-8 text-center text-slate-500">Không có từ vựng nào.</div>
  )

  if (done) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 pb-24 px-5">
      <div className="text-5xl">🎉</div>
      <div className="text-xl font-bold text-slate-800">Hoàn thành bài học!</div>
      <div className="text-slate-500">Đã học {words.length} từ vựng</div>
      <Link to="/" className="bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold">
        Về trang chủ
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-blue-700 px-5 pt-12 pb-4 text-white flex items-center gap-3">
        <Link to="/" className="text-blue-200 hover:text-white">←</Link>
        <div className="flex-1">
          <div className="font-semibold">{topicName ?? 'Tất cả từ vựng'}</div>
          <div className="text-xs text-blue-200">{index + 1} / {words.length}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-blue-800 h-1">
        <div
          className="bg-yellow-400 h-1 transition-all"
          style={{ width: `${((index + 1) / words.length) * 100}%` }}
        />
      </div>

      {/* Flashcard */}
      <div className="px-5 pt-8">
        <Flashcard word={word} onKnown={handleKnown} onUnknown={handleUnknown} />
      </div>
    </div>
  )
}
