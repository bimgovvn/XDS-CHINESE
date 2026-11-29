import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getAllWords } from '../data'
import { speakWord } from '../utils/speech'

export default function QuizPage() {
  const allWords = useMemo(() => getAllWords(), [])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const word = allWords[index]

  // Pick 4 options: 1 correct + 3 random
  const options = useMemo(() => {
    const correct = word.vi
    const others = allWords
      .filter((w) => w.id !== word.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.vi)
    return [...others, correct].sort(() => Math.random() - 0.5)
  }, [index])

  const handleSelect = (opt: string) => {
    if (selected) return
    setSelected(opt)
    if (opt === word.vi) setScore(score + 1)
  }

  const next = () => {
    if (index + 1 >= allWords.length) { setDone(true); return }
    setIndex(index + 1)
    setSelected(null)
  }

  if (done) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 pb-24 px-5">
      <div className="text-5xl">🏆</div>
      <div className="text-xl font-bold">{score} / {allWords.length} câu đúng</div>
      <Link to="/" className="bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold">Về trang chủ</Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-blue-700 px-5 pt-12 pb-4 text-white flex items-center gap-3">
        <Link to="/" className="text-blue-200">←</Link>
        <div className="flex-1">
          <div className="font-semibold">Quiz</div>
          <div className="text-xs text-blue-200">{index + 1}/{allWords.length} · ✓ {score}</div>
        </div>
      </div>

      <div className="px-5 pt-8 space-y-5">
        {/* Question */}
        <div className="bg-white rounded-2xl shadow p-6 text-center space-y-2">
          <div className="text-5xl hanzi font-bold text-blue-800">{word.hanzi}</div>
          <div className="text-slate-500 text-sm">{word.pinyin}</div>
          <button
            onClick={() => speakWord(word)}
            className="mt-1 p-2 rounded-full bg-blue-50 text-blue-700"
          >🔊</button>
          <div className="text-slate-500 text-sm">Chọn nghĩa tiếng Việt đúng:</div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {options.map((opt) => {
            let cls = 'w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition text-sm '
            if (!selected) cls += 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50'
            else if (opt === word.vi) cls += 'border-green-500 bg-green-50 text-green-800'
            else if (opt === selected) cls += 'border-red-400 bg-red-50 text-red-700'
            else cls += 'border-slate-100 bg-white text-slate-400'

            return (
              <button key={opt} className={cls} onClick={() => handleSelect(opt)}>
                {opt}
              </button>
            )
          })}
        </div>

        {selected && (
          <button
            onClick={next}
            className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold"
          >
            Câu tiếp theo →
          </button>
        )}
      </div>
    </div>
  )
}
