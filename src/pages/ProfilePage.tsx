import { getAllWords } from '../data'
import { getStats } from '../utils/progress'

export default function ProfilePage() {
  const allIds = getAllWords().map((w) => w.id)
  const stats = getStats(allIds)
  const pct = Math.round((stats.known / stats.total) * 100)

  const reset = () => {
    if (confirm('Xóa toàn bộ tiến trình học?')) {
      localStorage.removeItem('xds-chinese-progress')
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-blue-700 px-5 pt-12 pb-6 text-white">
        <div className="text-2xl">👤</div>
        <div className="font-bold text-lg">Tiến trình của tôi</div>
      </div>

      <div className="px-5 pt-6 space-y-4">
        {/* Progress card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="font-semibold text-slate-700 mb-3">Tổng quan</div>
          <div className="grid grid-cols-3 gap-3 text-center mb-4">
            <div className="bg-green-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-green-700">{stats.known}</div>
              <div className="text-xs text-green-600">Đã nhớ</div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-yellow-700">{stats.learning}</div>
              <div className="text-xs text-yellow-600">Đang học</div>
            </div>
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-slate-600">{stats.new}</div>
              <div className="text-xs text-slate-500">Chưa học</div>
            </div>
          </div>
          <div className="bg-slate-100 rounded-full h-3">
            <div className="bg-blue-600 h-3 rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-sm text-slate-500 mt-1 text-right">{pct}% hoàn thành</div>
        </div>

        {/* About */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="font-semibold text-slate-700 mb-2">Về ứng dụng</div>
          <div className="text-sm text-slate-500 space-y-1">
            <div>📚 Kho từ vựng: {stats.total} thuật ngữ chuyên ngành</div>
            <div>🏗️ Nguồn: Tài liệu hợp tác ICE – Glodon – SZMEDI</div>
            <div>🌐 Tiếng Trung · Tiếng Anh · Tiếng Việt</div>
          </div>
        </div>

        <button onClick={reset} className="w-full text-red-500 text-sm py-3 border border-red-200 rounded-xl hover:bg-red-50 transition">
          Xóa toàn bộ tiến trình
        </button>
      </div>
    </div>
  )
}
