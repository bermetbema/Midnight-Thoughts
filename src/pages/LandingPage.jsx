import { useState } from 'react'
import { Moon, Sparkles, Heart, Zap } from 'lucide-react'
import StarBackground from '../components/StarBackground'
import logo from '../lib/assets/2.jpeg'

export default function LandingPage({ onEnter }) {
  const [isHovering, setIsHovering] = useState(false)

  const features = [
    {
      icon: Moon,
      title: '💭 Поделись мыслью',
      description: 'Напиши свои самые глубокие, тайные мысли ночи. Та утром не пожалеешь.',
    },
    {
      icon: Heart,
      title: '🎵 Синхронный звук',
      description: 'Каждый звук отражает твое настроение. Музыка меняется в зависимости от эмоций.',
    },
    {
      icon: Sparkles,
      title: '🔮 Оракул ночи',
      description: 'AI анализирует твои мысли и дает мудрые советы из глубины психологии.',
    },
    {
      icon: Zap,
      title: '🌙 Журнал снов',
      description: 'Записывай свои сны, и психолог раскроет их символику с юнгианской позиции.',
    },
  ]

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-midnight text-white">
      <StarBackground />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-8 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-lunar via-glow to-lunar blur-2xl opacity-50 rounded-full" />
              <div className="relative bg-gradient-to-br from-lunar to-glow rounded-full p-1">
                <div className="bg-midnight rounded-full p-2">
                  <img
                    src={logo}
                    alt="Midnight Thoughts"
                    className="h-32 w-32 rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-lunar via-glow to-white bg-clip-text text-transparent leading-tight">
            Midnight Thoughts
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 mb-4 leading-relaxed">
            Платформа для ночных созерцаний
          </p>

          <p className="text-base sm:text-lg text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
            Когда наступает ночь, ты остаешься наедине со своими мыслями. Здесь они находят свой голос.
            <br />
            <span className="text-slate-300 font-semibold">Делись, слушай, расти, понимай.</span>
          </p>

          {/* Enter Button */}
          <button
            onClick={onEnter}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="relative group mb-20"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-r from-lunar to-glow rounded-full blur transition-all duration-500 ${
                isHovering ? 'opacity-100 blur-2xl' : 'opacity-60 blur-lg'
              }`}
            />
            <div className="relative px-10 py-4 bg-gradient-to-r from-lunar to-glow rounded-full text-slate-950 font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(94,148,255,0.4)]">
              ✨ Войти в платформу
            </div>
          </button>
        </div>

        {/* Features Grid */}
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-white/20 transition-all hover:bg-white/8 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-lunar/0 to-glow/0 group-hover:from-lunar/5 group-hover:to-glow/5 transition-all" />
                <div className="relative">
                  <div className="mb-4 inline-block p-3 rounded-xl bg-lunar/10 text-lunar">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center text-slate-500 text-sm">
          <p>Разработано для тех, кто ценит ночную тишину и глубокие мысли</p>
          <p className="mt-2">🌙 Midnight — твое пространство откровенности</p>
        </div>
      </div>
    </div>
  )
}