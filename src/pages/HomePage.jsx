import { useMemo, useRef, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import AudioPlayer from '../components/AudioPlayer'
import LanternToggle from '../components/LanternToggle'
import StarBackground from '../components/StarBackground'
import ThoughtCard from '../components/ThoughtCard'
import { requestMidnightOracle } from '../lib/openaiClient'

const sampleThoughts = [
  'Ночь — это голос, который говорит тише всего, но слышится громче всего.',
  'Иногда самые глубокие мысли приходят тогда, когда никто не смотрит.',
  'Луна знает больше секретов, чем кто-либо на земле.',
  'Чёрное небо — это холст, на котором рисуются самые яркие идеи.',
  'Сон — это комната, где хранятся нерассказанные истории.',
]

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

const moods = ['🌙', '💧', '✨', '🖤']

const createThought = () => ({
  id: crypto.randomUUID(),
  thought: getRandomItem(sampleThoughts),
  nickname: getRandomItem(randomNicknames),
  createdAt: 'сейчас',
  mood: getRandomItem(moods),
  reactions: { moon: Math.floor(Math.random() * 14), rain: Math.floor(Math.random() * 11), shine: Math.floor(Math.random() * 18), heart: Math.floor(Math.random() * 9) },
  aiResponse: '',
  relatedThoughtId: '',
})

export default function HomePage() {
  const [thoughts, setThoughts] = useState(Array.from({ length: 6 }, createThought))
  const [input, setInput] = useState('')
  const [hasMore, setHasMore] = useState(true)
  const [isFocused, setIsFocused] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLanternOn, setIsLanternOn] = useState(false)
  const [activeMood, setActiveMood] = useState(null)
  const textareaRef = useRef(null)

  const scrollToForm = () => {
    if (textareaRef.current) {
      textareaRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      textareaRef.current.focus()
    }
  }

  const displayThoughts = useMemo(() => thoughts, [thoughts])

  const scrollToThought = (id) => {
    const element = document.getElementById(`thought-${id}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      element.style.animation = 'pulse 0.6s ease-out'
    }
  }

  const fetchMoreThoughts = () => {
    setTimeout(() => {
      setThoughts((current) => {
        const nextItems = Array.from({ length: 4 }, createThought)
        const updated = [...current, ...nextItems]
        if (updated.length >= 36) {
          setHasMore(false)
        }
        return updated
      })
    }, 600)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setIsGenerating(true)
    try {
      const aiData = await requestMidnightOracle(text)
      setThoughts((current) => [
        {
          id: crypto.randomUUID(),
          thought: text,
          nickname: aiData.nickname || getRandomItem(randomNicknames),
          createdAt: 'только что',
          mood: aiData.mood || getRandomItem(moods),
          reactions: { moon: 0, rain: 0, shine: 0, heart: 0 },
          aiResponse: aiData.ai_response || '',
          relatedThoughtId: aiData.related_thought_id || '',
        },
        ...current,
      ])
    } catch (error) {
      console.error('AI generation failed', error)
      setThoughts((current) => [
        {
          id: crypto.randomUUID(),
          thought: text,
          nickname: getRandomItem(randomNicknames),
          createdAt: 'только что',
          mood: getRandomItem(moods),
          reactions: { moon: 0, rain: 0, shine: 0, heart: 0 },
          aiResponse: '',
          relatedThoughtId: '',
        },
        ...current,
      ])
    } finally {
      setInput('')
      setIsGenerating(false)
    }
  }

  const handleCreateThought = () => {
    setThoughts((current) => [createThought(), ...current])
  }

  const handleReaction = (id, reactionType) => {
    setThoughts((current) => current.map((item) => {
      if (item.id !== id) return item
      return {
        ...item,
        reactions: {
          ...item.reactions,
          [reactionType]: item.reactions[reactionType] + 1,
        },
      }
    }))
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-white">
      <StarBackground />
      <LanternToggle isLanternOn={isLanternOn} setIsLanternOn={setIsLanternOn} />
      <div className="relative z-10">

        <main className="mx-auto max-w-7xl px-6 pb-32 sm:px-10 lg:px-16">
          <section className="rounded-[38px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-2xl sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Cosmic Feed</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Последние ночные мысли</h2>
              </div>
              <p className="max-w-xl text-slate-300">
                Добавьте свою мысль, наблюдайте за другим миром и почувствуйте атмосферу тихого космоса.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto]">
              <label className="w-full">
                <textarea
                  ref={textareaRef}
                  rows="4"
                  value={input}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Напиши свою ночь здесь..."
                  className="input-glow min-h-[130px] resize-none"
                />
              </label>
              <button
                type="submit"
                className="hero-button self-end bg-gradient-to-r from-lunar via-glow to-slate-200 text-slate-950 shadow-[0_0_40px_rgba(94,148,255,0.28)] transition hover:scale-[1.01]"
                disabled={isGenerating}
              >
                {isGenerating ? 'Создаётся...' : 'Отправить мысль'}
              </button>
            </form>
          </section>

          <section className="mt-10 space-y-6">
            <InfiniteScroll
              dataLength={displayThoughts.length}
              next={fetchMoreThoughts}
              hasMore={hasMore}
              loader={<p className="text-center text-slate-400">Загружаем новые мысли...</p>}
              endMessage={<p className="text-center text-slate-400">Это пока конец ночной стены. Возвращайся позже.</p>}
              className="grid gap-6 md:grid-cols-2"
            >
              {displayThoughts.map((thought) => (
                <div key={thought.id} id={`thought-${thought.id}`} className="thought-enter">
                  <ThoughtCard
                    thought={thought.thought}
                    nickname={thought.nickname}
                    createdAt={thought.createdAt}
                    mood={thought.mood}
                    reactions={thought.reactions}
                    aiResponse={thought.aiResponse}
                    relatedThoughtId={thought.relatedThoughtId}
                    onReact={(reaction) => handleReaction(thought.id, reaction)}
                    onScrollToThought={scrollToThought}
                    lanternMode={isLanternOn}
                    onMoodHover={setActiveMood}
                  />
                </div>
              ))}
            </InfiniteScroll>
          </section>
        </main>
      </div>
      <AudioPlayer activeMood={activeMood} />
    </div>
  )
}
