import { Link } from 'react-router-dom'
import logo from '../assets/hero.png'

export default function Header({ displayName, handleSignOut, status }) {
  return (
    <header className="app-header">
      <div className="header-container">
        <Link to="/thoughts" className="header-brand">
          <img src={logo} alt="Midnight Thoughts" className="header-logo" />
          <span className="header-title">Midnight Thoughts</span>
        </Link>
        
        <nav className="header-nav">
          <Link to="/thoughts" className="header-link">Мысли</Link>
          <Link to="/profile" className="header-link">Профиль</Link>
          <span className="header-user">{displayName}</span>
          <button 
            className="header-logout" 
            onClick={handleSignOut}
            disabled={status === 'loading'}
          >
            Выйти
          </button>
        </nav>
      </div>
    </header>
  )
}
