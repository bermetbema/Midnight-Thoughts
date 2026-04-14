import BackgroundScene from '../components/BackgroundScene'
import Header from '../components/Header'

export default function ThoughtsPage({ displayName, handleSignOut, status }) {
  return (
    <div className="app-shell">
      <BackgroundScene />
      <Header displayName={displayName} handleSignOut={handleSignOut} status={status} />
      <main className="main-content">
        <div className="container">
          <section className="page-section">
            <div className="section-header">
              <h1>Добро пожаловать, {displayName}</h1>
              <p>Твои ночные мысли теперь под защитой, с уютным светом и чистым интерфейсом.</p>
            </div>
            <section className="thoughts-grid">
              <article className="thought-card">
                <p>В тишине ночи мысли становятся голосом, а экран — пространством для звёздных идей.</p>
              </article>
              <article className="thought-card">
                <p>Пусть каждый клик будет как шаг по крышам сияющего города.</p>
              </article>
              <article className="thought-card highlight">
                <p>Здесь создаются ночные записи, а Firebase сохранит твой ник и путь.</p>
              </article>
            </section>
          </section>
        </div>
      </main>
    </div>
  )
}
