import logo from '../assets/hero.png'

export default function BackgroundScene() {
  return (
    <div className="background">
      <div className="stars"></div>
      <div className="stars small"></div>
      <div className="moon-glow"></div>
      <div className="city-silhouette"></div>
      <div className="logo-container">
        <img src={logo} alt="Midnight Thoughts" className="logo" />
        <p className="logo-text">Midnight Thoughts</p>
      </div>
    </div>
  )
}
