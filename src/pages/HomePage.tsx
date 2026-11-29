import { Link } from 'react-router-dom'
import { ALL_TOPICS, getAllWords } from '../data'
import { getStats } from '../utils/progress'

export default function HomePage() {
  const allIds = getAllWords().map((w) => w.id)
  const stats = getStats(allIds)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-700 to-blue-900 pb-24">
      {/* Header */}
      <div className="px-5 pt-12 pb-6 text-white">
        <div className="text-2xl font-bold">XDS 中文</div>
        <div className="text-blue-200 text-sm">Tiếng Trung Chuyên ngành Xây dựng & BIM</div>
      </div>

      {/* Stats bar */}
      <div className="mx-5 bg-white/10 backdrop-blur rounded-2xl p-4 flex justify-around text-white mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.known}</div>
          <div className="text-xs text-blue-200">Đã nhớ</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.learning}</div>
          <div className="text-xs text-blue-200">Đang học</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.new}</div>
          <div className="text-xs text-blue-200">Chưa học</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-xs text-blue-200">Tổng</div>
        </div>
      </div>

      {/* Quick action */}
      <div className="mx-5 mb-6">
        <Link
          to="/learn"
          className="block w-full bg-white text-blue-800 font-bold text-center py-4 rounded-2xl shadow-lg text-lg hover:bg-blue-50 transition"
        >
          🚀 Bắt đầu học ngay
        </Link>
      </div>

      {/* Topics */}
      <div className="px-5">
        <div className="text-white font-semibold mb-3">Chủ đề học</div>
        <div className="grid grid-cols-2 gap-3">
          {ALL_TOPICS.map((topic) => {
            const topicStats = getStats(topic.words.map((w) => w.id))
            const pct = Math.round((topicStats.known / topicStats.total) * 100)
            return (
              <Link
                key={topic.topic}
                to={`/learn?topic=${encodeURIComponent(topic.topic)}`}
                className="bg-white rounded-2xl p-4 shadow hover:shadow-md transition"
              >
                <div className="text-2xl mb-1">{topic.icon}</div>
                <div className="font-semibold text-sm text-slate-800 leading-tight">{topic.topic}</div>
                <div className="text-xs text-slate-400 mt-1">{topicStats.total} từ</div>
                <div className="mt-2 bg-slate-100 rounded-full h-1.5">
                  <div
                    className="bg-blue-600 h-1.5 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-xs text-blue-600 mt-1">{pct}%</div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
