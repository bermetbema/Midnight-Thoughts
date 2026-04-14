import { motion } from 'framer-motion'
import { Heart, Moon, Droplet, Sparkles } from 'lucide-react'

const reactionMap = [
  { label: 'Moon', icon: Moon, key: 'moon' },
  { label: 'Rain', icon: Droplet, key: 'rain' },
  { label: 'Shine', icon: Sparkles, key: 'shine' },
  { label: 'Soul', icon: Heart, key: 'heart' },
]

const moodStyles = {
  '🌙': { gradient: 'linear-gradient(135deg, rgba(95,184,255,0.3), rgba(45,91,255,0.4))', glow: 'rgba(95,184,255,0.22)' },
  '💧': { gradient: 'linear-gradient(135deg, rgba(94,206,255,0.3), rgba(25,92,255,0.4))', glow: 'rgba(94,206,255,0.22)' },
  '✨': { gradient: 'linear-gradient(135deg, rgba(255,221,108,0.28), rgba(250,132,255,0.25))', glow: 'rgba(255,221,108,0.18)' },
  '🖤': { gradient: 'linear-gradient(135deg, rgba(146,112,246,0.25), rgba(28,26,39,0.65))', glow: 'rgba(146,112,246,0.22)' },
}

export default function ThoughtCard({ thought, nickname, createdAt, mood, reactions, onReact, aiResponse, relatedThoughtId, onScrollToThought, lanternMode, onMoodHover }) {
  const moodStyle = moodStyles[mood] || moodStyles['✨']
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`glass-card overflow-hidden p-6 shadow-neon ${lanternMode ? 'lantern-mode' : ''}`}
      style={{
        borderImage: `${moodStyle.gradient} 1`,
        boxShadow: `0 26px 100px ${moodStyle.glow}`,
      }}
      onMouseEnter={() => onMoodHover?.(mood)}
      onMouseLeave={() => onMoodHover?.(null)}
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3 text-sm text-slate-200">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-3xl text-xl font-bold shadow-[0_0_24px_rgba(255,255,255,0.18)]"
              style={{ background: moodStyle.gradient, boxShadow: `0 0 25px ${moodStyle.glow}` }}
            >
              {mood}
            </span>
            <span className="uppercase tracking-[0.32em] text-slate-400">{nickname}</span>
          </div>
          <p className="text-xs text-slate-500">{createdAt}</p>
        </div>
        <span className="rounded-full bg-gradient-to-r from-slate-800/80 via-slate-900/80 to-slate-950/90 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/15 backdrop-blur-xl">
          Anonymous
        </span>
      </div>

      <p className="mb-6 text-lg leading-8 text-slate-100 text-neon thought-text">{thought}</p>
      {aiResponse ? (
        <div className="mb-4 rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200 shadow-[0_0_40px_rgba(79,126,255,0.12)]">
          <p className="font-semibold text-slate-100">Оракул:</p>
          <p className="mt-2 text-slate-300">{aiResponse}</p>
        </div>
      ) : null}
      {relatedThoughtId ? (
        <button
          type="button"
          onClick={() => onScrollToThought?.(relatedThoughtId)}
          className="mb-4 block w-full rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-500/5 to-violet-600/5 px-4 py-3 text-left text-sm text-violet-100 transition hover:border-violet-400/40 hover:bg-violet-500/8"
        >
          <p className="font-semibold text-violet-200">✨ Найти связанную мысль</p>
          <p className="mt-1 text-xs text-violet-200/70">Эта мысль перекликается с ночным эхом...</p>
        </button>
      ) : null}
      <div className="flex flex-wrap gap-3">
        {reactionMap.map((reaction) => {
          const Icon = reaction.icon
          return (
            <button
              key={reaction.key}
              type="button"
              onClick={() => onReact?.(reaction.key)}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4 text-lunar" />
              <span>{reactions?.[reaction.key] ?? 0}</span>
            </button>
          )
        })}
      </div>
    </motion.article>
  )
}
