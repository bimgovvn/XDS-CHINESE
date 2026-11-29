import type { Word } from '../types'
import { speakWord } from '../utils/speech'
import { useState } from 'react'

interface Props {
  word: Word
  onKnown: () => void
  onUnknown: () => void
}

export default function Flashcard({ word, onKnown, onUnknown }: Props) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto">
      {/* Card */}
      <div
        className="w-full bg-white rounded-2xl shadow-lg p-6 cursor-pointer select-none min-h-64 flex flex-col items-center justify-center gap-3 border border-slate-100"
        onClick={() => setFlipped(!flipped)}
      >
        {/* Hanzi + pinyin always visible */}
        <div className="text-5xl font-bold hanzi text-blue-800 text-center leading-tight">
          {word.hanzi}
        </div>
        <div className="text-slate-500 text-sm">{word.pinyin}</div>

        {/* Speak button */}
        <button
          className="mt-1 p-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 transition"
          onClick={(e) => { e.stopPropagation(); speakWord(word) }}
          title="Nghe phát âm"
        >
          🔊
        </button>

        {/* Flip to reveal */}
        {!flipped ? (
          <div className="text-slate-400 text-xs mt-2">👆 Nhấn để xem nghĩa</div>
        ) : (
          <div className="mt-2 text-center space-y-2 w-full">
            <div className="text-xl font-semibold text-slate-800">{word.vi}</div>
            <div className="text-sm text-slate-500 italic">{word.en}</div>
            <div className="mt-3 bg-slate-50 rounded-xl p-3 text-left space-y-1">
              <div className="text-sm hanzi text-slate-700">{word.example_zh}</div>
              <div className="text-xs text-slate-400">{word.example_pinyin}</div>
              <div className="text-xs text-slate-600 italic">{word.example_vi}</div>
            </div>
          </div>
        )}
      </div>

      {/* Action buttons – only show after flip */}
      {flipped && (
        <div className="flex gap-3 w-full">
          <button
            onClick={onUnknown}
            className="flex-1 py-3 rounded-xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition text-sm"
          >
            ← Chưa nhớ
          </button>
          <button
            onClick={onKnown}
            className="flex-1 py-3 rounded-xl bg-green-50 text-green-700 font-semibold hover:bg-green-100 transition text-sm"
          >
            Đã nhớ →
          </button>
        </div>
      )}

      {/* Level badge */}
      <div className="text-xs text-slate-400">
        Nguồn: {word.source} &nbsp;·&nbsp;
        {'⭐'.repeat(word.level)} Cấp {word.level}
      </div>
    </div>
  )
}
