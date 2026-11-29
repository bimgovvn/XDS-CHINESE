import { useState } from 'react'
import { getAllWords } from '../data'
import { speakWord } from '../utils/speech'

export default function DictionaryPage() {
  const allWords = getAllWords()
  const [query, setQuery] = useState('')

  const results = query.length < 1 ? allWords : allWords.filter((w) =>
    w.hanzi.includes(query) ||
    w.pinyin.toLowerCase().includes(query.toLowerCase()) ||
    w.vi.toLowerCase().includes(query.toLowerCase()) ||
    w.en.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-blue-700 px-5 pt-12 pb-4 text-white">
        <div className="font-bold text-lg">🔍 Tra từ điển</div>
        <div className="text-xs text-blue-200">{allWords.length} thuật ngữ</div>
      </div>

      <div className="px-5 pt-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập Hán tự, pinyin hoặc nghĩa tiếng Việt..."
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white shadow-sm"
        />
      </div>

      <div className="px-5 pt-4 space-y-2">
        {results.map((w) => (
          <div key={w.id} className="bg-white rounded-xl p-4 shadow-sm flex items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="hanzi text-xl font-bold text-blue-800">{w.hanzi}</span>
                <span className="text-xs text-slate-400">{w.pinyin}</span>
                <button onClick={() => speakWord(w)} className="text-blue-500 text-xs">🔊</button>
              </div>
              <div className="text-sm font-medium text-slate-700 mt-0.5">{w.vi}</div>
              <div className="text-xs text-slate-400 italic">{w.en}</div>
            </div>
            <span className="text-xs bg-blue-50 text-blue-600 rounded-full px-2 py-0.5 shrink-0">
              {'⭐'.repeat(w.level)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
