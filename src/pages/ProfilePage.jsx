import BackgroundScene from '../components/BackgroundScene'
import Header from '../components/Header'

export default function ProfilePage({ user, displayName, handleSignOut, status }) {
  const provider = user?.providerData?.[0]?.providerId || 'anonymous'
  const email = user?.email || 'Почта не указана'
  const uid = user?.uid || '—'

  return (
    <div className="app-shell">
      <BackgroundScene />
      <Header displayName={displayName} handleSignOut={handleSignOut} status={status} />
      <main className="main-content">
        <div className="container">
          <section className="page-section">
            <div className="section-header">
              <h1>Профиль: {displayName}</h1>
              <p>Здесь ты можешь увидеть свои данные аккаунта и выйти из безопасного ночного пространства.</p>
            </div>

            <div className="profile-grid">
              <div className="profile-card main-card">
                <h2>Информация акаунта</h2>
                <div className="profile-info">
                  <div>
                    <span>Никнейм</span>
                    <strong>{displayName}</strong>
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>{email}</strong>
                  </div>
                  <div>
                    <span>UID</span>
                    <strong>{uid}</strong>
                  </div>
                  <div>
                    <span>Авторизация</span>
                    <strong>{provider}</strong>
                  </div>
                </div>
              </div>

              <div className="profile-card accent-card">
                <h2>Ночное пространство</h2>
                <p>
                  Записи будут сохранены в Firestore под твоим аккаунтом. Если ты вошёл анонимно, никнейм генерируется автоматически.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
