import { Link, useLocation } from 'react-router-dom'

const tabs = [
  { to: '/', icon: '🏠', label: 'Home' },
  { to: '/learn', icon: '📚', label: 'Học' },
  { to: '/quiz', icon: '🎯', label: 'Quiz' },
  { to: '/dictionary', icon: '🔍', label: 'Tra từ' },
  { to: '/profile', icon: '👤', label: 'Tôi' },
]

export default function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around z-50 pb-safe">
      {tabs.map((t) => {
        const active = pathname === t.to || (t.to !== '/' && pathname.startsWith(t.to))
        return (
          <Link
            key={t.to}
            to={t.to}
            className={`flex flex-col items-center py-2 px-3 text-xs transition ${
              active ? 'text-blue-700 font-semibold' : 'text-slate-400'
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            <span>{t.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
