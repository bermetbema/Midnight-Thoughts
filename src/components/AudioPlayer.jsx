import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, Sparkles } from 'lucide-react'

const presets = [
  { key: 'rain', label: '🌧️ Дождь за окном', description: 'Реалистичный звук дождя' },
  { key: 'campfire', label: '🔥 Ночной костер', description: 'Теплый звук огня' },
  { key: 'lofi', label: '🎶 Lo-fi Beats', description: 'Расслабляющие ночные звуки' },
]

const moodFrequencies = {
  '🌙': { freq: 55, label: 'Луна: отражение', color: 'from-blue-400 to-cyan-300' },
  '💧': { freq: 58, label: 'Вода: поток', color: 'from-cyan-400 to-blue-300' },
  '✨': { freq: 65, label: 'Свет: надежда', color: 'from-yellow-300 to-amber-200' },
  '🖤': { freq: 50, label: 'Глубина: тайна', color: 'from-purple-500 to-purple-300' },
}

// Генерирует белый шум
function generateWhiteNoise(audioContext, duration) {
  const length = audioContext.sampleRate * duration
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

// Генерирует коричневый шум (низкочастотный)
function generateBrownNoise(audioContext, duration) {
  const length = audioContext.sampleRate * duration
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  let lastOut = 0.0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    data[i] = (lastOut + 0.02 * white) / 1.02
    lastOut = data[i]
  }
  return buffer
}

export default function AudioPlayer({ activeMood }) {
  const [active, setActive] = useState('rain')
  const [isPlaying, setIsPlaying] = useState(false)
  const [soundMode, setSoundMode] = useState('manual')
  const audioRef = useRef(null)
  const sourceRef = useRef(null)
  const gainRef = useRef(null)
  const filterRef = useRef(null)

  useEffect(() => {
    if (activeMood && soundMode === 'auto') {
      setIsPlaying(true)
    }
  }, [activeMood, soundMode])

  useEffect(() => {
    if (!isPlaying) {
      if (sourceRef.current) {
        try {
          sourceRef.current.stop()
          sourceRef.current.disconnect()
        } catch (e) {
          console.log('Source already stopped')
        }
        sourceRef.current = null
      }
      if (audioRef.current && audioRef.current.state !== 'closed') {
        try {
          audioRef.current.close()
        } catch (e) {
          console.log('AudioContext already closed')
        }
      }
      audioRef.current = null
      return
    }

    try {
      // Создаем новый AudioContext
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      if (audioContext.state === 'suspended') {
        audioContext.resume().catch(e => console.log('Resume failed:', e))
      }

      // Создаем фильтр для улучшения звука
      const filter = audioContext.createBiquadFilter()
      
      // Выбираем буффер в зависимости от пресета
      let buffer
      let filterType = 'lowpass'
      let filterFreq = 8000
      
      if (soundMode === 'auto' && activeMood === '🌙') {
        // Луна: чистый звук без фильтра
        buffer = generateWhiteNoise(audioContext, 4)
        filterFreq = 12000
      } else if (soundMode === 'auto' && activeMood === '💧') {
        // Вода: фильтрованный noise
        buffer = generateWhiteNoise(audioContext, 4)
        filterFreq = 6000
      } else if (soundMode === 'auto' && activeMood === '✨') {
        // Свет: яркий звук
        buffer = generateWhiteNoise(audioContext, 4)
        filterFreq = 10000
      } else if (soundMode === 'auto' && activeMood === '🖤') {
        // Глубина: низкий коричневый шум
        buffer = generateBrownNoise(audioContext, 4)
        filterFreq = 3000
      } else if (active === 'rain') {
        // Дождь
        buffer = generateWhiteNoise(audioContext, 4)
        filterFreq = 7000
      } else if (active === 'campfire') {
        // Костер
        buffer = generateBrownNoise(audioContext, 4)
        filterFreq = 4000
      } else {
        // Lo-fi
        buffer = generateWhiteNoise(audioContext, 4)
        filterFreq = 8000
      }

      // Настраиваем фильтр
      filter.type = filterType
      filter.frequency.setValueAtTime(filterFreq, audioContext.currentTime)
      
      // Создаем source и gain
      const source = audioContext.createBufferSource()
      const gain = audioContext.createGain()
      
      source.buffer = buffer
      source.loop = true
      
      // Соединяем: source -> filter -> gain -> destination
      source.connect(filter)
      filter.connect(gain)
      gain.connect(audioContext.destination)
      
      // Устанавливаем громкость
      gain.gain.setValueAtTime(0.3, audioContext.currentTime)
      
      // Запускаем звук
      source.start(audioContext.currentTime)
      
      audioRef.current = audioContext
      sourceRef.current = source
      gainRef.current = gain
      filterRef.current = filter
      
      console.log(`🎵 Звук запущен: ${active} (${soundMode === 'auto' ? activeMood : ''})`)
    } catch (error) {
      console.error('❌ Ошибка Audio API:', error.message)
    }
  }, [isPlaying, active, soundMode, activeMood])

  return (
    <>
      {/* Audio Status Indicator */}
      {isPlaying && (
        <div className="fixed bottom-32 left-6 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/50 px-4 py-2 backdrop-blur-md animate-pulse">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-semibold text-green-300">🔊 ЗВУК АКТИВЕН</span>
        </div>
      )}

      {soundMode === 'auto' && activeMood && moodFrequencies[activeMood] && (
        <div
          className="pointer-events-none fixed bottom-32 right-6 z-40 animate-pulse rounded-2xl border border-white/20 bg-gradient-to-br p-3 shadow-[0_0_30px_rgba(94,148,255,0.2)] backdrop-blur-md"
          style={{
            backgroundImage: `linear-gradient(135deg, ${moodFrequencies[activeMood].color === 'from-blue-400 to-cyan-300' ? 'rgba(96,165,250,0.1) 0%' : 'rgba(94,148,255,0.1) 0%'}, rgba(100,116,139,0.05) 100%)`,
          }}
        >
          <div className="flex items-center gap-2 text-xs text-slate-100">
            <Sparkles className="h-3 w-3 text-amber-300" />
            <div>
              <p className="font-semibold">🎵 Синхро режим</p>
              <p className="text-slate-400">{moodFrequencies[activeMood].label}</p>
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/90 px-6 py-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-slate-200">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900/80 text-lunar ring-1 ring-white/10">
            <Volume2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-400">
              {soundMode === 'auto' ? 'Синхронный режим' : 'Атмосферический пресет'}
            </p>
            <p className="font-semibold text-white">
              {soundMode === 'auto' && activeMood && moodFrequencies[activeMood]
                ? moodFrequencies[activeMood].label
                : presets.find((preset) => preset.key === active)?.label}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {soundMode === 'auto' && activeMood && moodFrequencies[activeMood]
                ? 'Звук синхронизирован с настроением'
                : presets.find((preset) => preset.key === active)?.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSoundMode(soundMode === 'auto' ? 'manual' : 'auto')}
            className={`rounded-full px-4 py-2 text-sm transition ${
              soundMode === 'auto'
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_0_20px_rgba(251,146,60,0.3)]'
                : 'bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            {soundMode === 'auto' ? '🎵 Синхро ВКЛ' : '🎵 Синхро ВЫКЛ'}
          </button>

          {soundMode === 'manual' &&
            presets.map((preset) => (
              <button
                key={preset.key}
                type="button"
                onClick={() => setActive(preset.key)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active === preset.key
                    ? 'bg-lunar text-slate-950 shadow-[0_0_20px_rgba(94,148,255,0.3)]'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {preset.label}
              </button>
            ))}

          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-lunar to-glow px-4 py-2 text-sm font-semibold text-slate-950 transition shadow-[0_0_20px_rgba(94,148,255,0.25)] hover:shadow-[0_0_32px_rgba(94,148,255,0.35)]"
          >
            <Play className="h-4 w-4" />
            Воспроизвести
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/15"
            >
              <Pause className="h-4 w-4" />
              Пауза
            </button>
          )}
        </div>
      </div>
      </div>
    </>
  )
}
