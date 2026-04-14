import { Lightbulb, Moon } from 'lucide-react'

export default function LanternToggle({ isLanternOn, setIsLanternOn }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-xl">
      <button
        type="button"
        onClick={() => setIsLanternOn(!isLanternOn)}
        className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition ${
          isLanternOn
            ? 'bg-yellow-400/20 text-yellow-300 ring-1 ring-yellow-400/30'
            : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
        }`}
      >
        {isLanternOn ? <Lightbulb className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {isLanternOn ? 'Фонарик ВКЛ' : 'Ночной режим'}
      </button>
      <p className="text-xs text-slate-400">Наведи чтобы прочитать</p>
    </div>
  )
}
