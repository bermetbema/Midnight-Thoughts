import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import HomePage from './pages/HomePage'
import DreamJournalPage from './pages/DreamJournalPage'
import './index.css'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('thoughts')

  if (!isLoggedIn) {
    return <LandingPage onEnter={() => setIsLoggedIn(true)} />
  }

  return (
    <div>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentPage('thoughts')}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                currentPage === 'thoughts'
                  ? 'bg-lunar text-slate-950 shadow-[0_0_20px_rgba(94,148,255,0.3)]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              💭 Ночные мысли
            </button>
            <button
              onClick={() => setCurrentPage('dreams')}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                currentPage === 'dreams'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_20px_rgba(216,92,255,0.3)]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              🌙 Журнал снов
            </button>
          </div>

          <button
            onClick={() => setIsLoggedIn(false)}
            className="px-4 py-2 rounded-full text-sm font-semibold text-slate-200 hover:text-white border border-white/10 hover:border-white/20 transition"
          >
            Выход
          </button>
        </div>
      </nav>

      {/* Page Content */}
      <div className="pt-20">
        {currentPage === 'thoughts' && <HomePage />}
        {currentPage === 'dreams' && <DreamJournalPage />}
      </div>
    </div>
  )
}

