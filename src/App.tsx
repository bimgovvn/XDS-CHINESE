import { HashRouter, Routes, Route } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import HomePage from './pages/HomePage'
import LearnPage from './pages/LearnPage'
import QuizPage from './pages/QuizPage'
import DictionaryPage from './pages/DictionaryPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <HashRouter>
      <div className="max-w-md mx-auto relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/dictionary" element={<DictionaryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  )
}
