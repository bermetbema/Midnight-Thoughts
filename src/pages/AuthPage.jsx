import BackgroundScene from '../components/BackgroundScene'

export default function AuthPage({ handleGoogleLogin, handleAnonymousLogin, status, error }) {
  return (
    <div className="app-shell">
      <BackgroundScene />
      <main className="auth-shell">
        <div className="brand-panel">
          <div className="brand-mark" />
          <div>
            <p className="eyebrow">Midnight Thoughts</p>
            <h1>Войти и начать ночные заметки</h1>
            <p className="subtitle">
              Атмосферная страница авторизации с плавным glassmorphism, Firebase Auth и хранилищем данных.
            </p>
          </div>
        </div>

        <section className="auth-card">
          <div className="auth-copy">
            <h2>Выберите способ входа</h2>
            <p>Погрузись в ночное пространство и сохрани свой никнейм в Firestore.</p>
          </div>

          <div className="actions">
            <button
              className="button button-primary"
              onClick={handleGoogleLogin}
              disabled={status === 'loading'}
            >
              <span className="button-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.6-.3-2.4H12v4.6h6.2c-.3 1.5-1.2 2.8-2.4 3.7v3.1h3.9c2.3-2.1 3.7-5.3 3.7-9z" />
                  <path fill="#34A853" d="M12 23c3.2 0 5.8-1 7.8-2.8l-3.9-3.1c-1.1.8-2.5 1.3-3.9 1.3-3 0-5.6-2-6.5-4.8H1.5v3.1C3.6 20.8 7.5 23 12 23z" />
                  <path fill="#FBBC05" d="M5.5 13.4c-.2-.7-.3-1.5-.3-2.4s.1-1.7.3-2.4V5.5H1.5A11 11 0 0 0 1 12c0 1.8.4 3.6 1.5 5.1l4-3.7z" />
                  <path fill="#EA4335" d="M12 4.6c1.7 0 3.2.6 4.4 1.8l3.3-3.3C17.7 1 15.2 0 12 0 7.5 0 3.6 2.2 1.5 5.5l4 3.1C6.4 6.6 9 4.6 12 4.6z" />
                </svg>
              </span>
              Войти через Google
            </button>
            <button
              className="button button-secondary"
              onClick={handleAnonymousLogin}
              disabled={status === 'loading'}
            >
              Войти анонимно
            </button>
          </div>

          <p className="hint">Никнейм будет создан автоматически</p>

          {error && <p className="error-message">{error}</p>}
        </section>
      </main>
    </div>
  )
}
