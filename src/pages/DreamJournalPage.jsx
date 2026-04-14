import { useMemo, useRef, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { Moon } from 'lucide-react'
import AudioPlayer from '../components/AudioPlayer'
import StarBackground from '../components/StarBackground'
import LanternToggle from '../components/LanternToggle'
import { motion } from 'framer-motion'

const randomNicknames = [
  'Lonely Moon',
  'Midnight Whisper',
  'Dream Traveler',
  'Velvet Star',
  'Shadow Poet',
  'Lunar Echo',
  'Silent Galaxy',
]

const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)]

const createDream = () => ({
  id: crypto.randomUUID(),
  title: 'Сны из глубины',
  description:
    'Это место, где твои подсознательные образы встречают психологический анализ. Напиши свой сон и позволь Оракулу раскрыть его символику.',
  timestamp: 'давно',
  analysis: {
    interpretation: 'Твои сны отражают скрытые страхи и желания, которые требуют внимания.',
    symbolism: '💎 Символы представляют части твоей личности, которые ждут интеграции.',
    growth:
      '🌱 Этот сон приглашает тебя к глубокой внутренней работе и трансформации.',
  },
})

export default function DreamJournalPage() {
  const [dreams, setDreams] = useState(Array.from({ length: 3 }, createDream))
  const [input, setInput] = useState('')
  const [dreamTitle, setDreamTitle] = useState('')
  const [hasMore, setHasMore] = useState(true)
  const [isFocused, setIsFocused] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLanternOn, setIsLanternOn] = useState(false)
  const textareaRef = useRef(null)

  const displayDreams = useMemo(() => dreams, [dreams])

  const fetchMoreDreams = () => {
    setTimeout(() => {
      setDreams((current) => {
        const nextItems = Array.from({ length: 2 }, createDream)
        const updated = [...current, ...nextItems]
        if (updated.length >= 15) {
          setHasMore(false)
        }
        return updated
      })
    }, 600)
  }

  const handleSubmitDream = async (event) => {
    event.preventDefault()
    const text = input.trim()
    const title = dreamTitle.trim()
    if (!text || !title) return

    setIsGenerating(true)
    try {
      // Generate Jungian analysis using OpenAI
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `Ты - опытный Юнгианский психолог ночи. Проанализируй сны с глубокой символической перспективой. 
              Ответь строго в JSON формате:
              {
                "interpretation": "Краткое толкование сна (1-2 предложения)",
                "symbolism": "Анализ ключевых символов (3-4 строки). Начни с 💎",
                "growth": "Психологический рост и рекомендация (2-3 строки). Начни с 🌱"
              }`,
            },
            {
              role: 'user',
              content: `Сон: "${text}". Проанализируй с глубокой Юнгианской перспективой.`,
            },
          ],
          temperature: 0.8,
          max_tokens: 400,
        }),
      })

      let analysis = {
        interpretation: 'Твой сон хранит мудрость подсознания.',
        symbolism: '💎 Каждый образ — зеркало твоей внутренней.природы.',
        growth: '🌱 Прислушайся к голосу своего теневого я.',
      }

      if (response.ok) {
        const data = await response.json()
        try {
          const content = data.choices?.[0]?.message?.content
          if (content) {
            analysis = JSON.parse(content)
          }
        } catch (parseError) {
          console.error('Failed to parse AI response', parseError)
        }
      }

      setDreams((current) => [
        {
          id: crypto.randomUUID(),
          title: title,
          description: text,
          timestamp: 'только что',
          analysis: analysis,
        },
        ...current,
      ])
    } catch (error) {
      console.error('Dream analysis failed', error)
      setDreams((current) => [
        {
          id: crypto.randomUUID(),
          title: title,
          description: text,
          timestamp: 'только что',
          analysis: {
            interpretation: 'Твой сон приносит важные послания из глубины.',
            symbolism:
              '💎 Символы ждут твоего внимания и интеграции в сознание.',
            growth:
              '🌱 Позволь этому сну растворить завесу между сознанием и тенью.',
          },
        },
        ...current,
      ])
    } finally {
      setInput('')
      setDreamTitle('')
      setIsGenerating(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-white">
      <StarBackground />
      <LanternToggle isLanternOn={isLanternOn} setIsLanternOn={setIsLanternOn} />

      <div className="relative z-10">
        <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 ring-1 ring-white/10">
                <Moon className="h-7 w-7 text-purple-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Ночной архив</p>
                <h1 className="mt-2 text-3xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent sm:text-4xl">
                  Журнал снов
                </h1>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 pb-32 sm:px-10 lg:px-16">
          <section className="mt-8 rounded-[38px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-2xl sm:p-8">
            <form onSubmit={handleSubmitDream} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Название сна
                </label>
                <input
                  type="text"
                  value={dreamTitle}
                  onChange={(e) => setDreamTitle(e.target.value)}
                  placeholder="Напр: Полет над городом ночью..."
                  className="input-glow w-full rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Описание сна
                </label>
                <textarea
                  ref={textareaRef}
                  rows="5"
                  value={input}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Расскажи о своем сне подробно. Какие образы тебя поражали? Какие чувства ты испытывал?"
                  className="input-glow w-full resize-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setInput('')
                    setDreamTitle('')
                  }}
                  className="rounded-full border border-white/20 px-6 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                >
                  Отменить
                </button>
                <button
                  type="submit"
                  className="hero-button bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_40px_rgba(216,92,255,0.28)] transition hover:scale-[1.01]"
                  disabled={isGenerating}
                >
                  {isGenerating ? 'Анализирую...' : 'Анализировать сон'}
                </button>
              </div>
            </form>
          </section>

          <section className="mt-10 space-y-6">
            <h2 className="text-2xl font-semibold text-slate-100">Архив ночных видений</h2>
            <InfiniteScroll
              dataLength={displayDreams.length}
              next={fetchMoreDreams}
              hasMore={hasMore}
              loader={<p className="text-center text-slate-400">Углубляемся в подсознание...</p>}
              endMessage={
                <p className="text-center text-slate-400">
                  Это пока конец архива. Видимо, снов больше нет.
                </p>
              }
              className="grid gap-6 md:grid-cols-2"
            >
              {displayDreams.map((dream) => (
                <motion.article
                  key={dream.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={`glass-card overflow-hidden rounded-2xl border border-white/10 p-6 shadow-neon backdrop-blur-xl transition ${
                    isLanternOn ? 'lantern-mode' : ''
                  }`}
                  style={{
                    borderImage:
                      'linear-gradient(135deg, rgba(216,92,255,0.3), rgba(168,85,247,0.4)) 1',
                    boxShadow:
                      '0 26px 100px rgba(216,92,255,0.22), inset 0 1px 0 rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-purple-100">{dream.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{dream.timestamp}</p>
                  </div>

                  <p className="mb-6 leading-7 text-slate-200 thought-text">{dream.description}</p>

                  <div className="space-y-4 rounded-xl bg-slate-900/40 p-4 border border-white/5">
                    <div>
                      <p className="text-sm font-semibold text-purple-200">📖 Толкование</p>
                      <p className="mt-1 text-sm text-slate-300">{dream.analysis.interpretation}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-purple-200">{dream.analysis.symbolism.split(':')[0]}</p>
                      <p className="mt-1 text-sm text-slate-300">
                        {dream.analysis.symbolism.substring(dream.analysis.symbolism.indexOf(' ') + 1)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-purple-200">{dream.analysis.growth.split(':')[0]}</p>
                      <p className="mt-1 text-sm text-slate-300">
                        {dream.analysis.growth.substring(dream.analysis.growth.indexOf(' ') + 1)}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </InfiniteScroll>
          </section>
        </main>
      </div>

      <AudioPlayer />
    </div>
  )
}
