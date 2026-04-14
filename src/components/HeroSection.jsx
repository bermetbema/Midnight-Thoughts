import { motion } from "framer-motion"
import { Moon, Sparkles } from "lucide-react"
import logo from "../assets/2.jpeg"

export default function HeroSection({ onScrollToForm }) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl">
              <Moon className="h-4 w-4 text-lunar" />
              <span>Midnight Thoughts — простая атмосфера для ночных заметок</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Глубокие мысли в ночном космосе.
              </h1>

              <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
                Создавай анонимные заметки, наблюдай за «Cosmic Feed» и чувствуешь атмосферу каждого события.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onScrollToForm}
                className="hero-button"
              >
                Поделиться мыслью
              </button>

              <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 backdrop-blur-xl">
                <div className="flex items-center gap-2 text-slate-200">
                  <Sparkles className="h-4 w-4 text-glow" />
                  <span>Вдохновение: «Лунный странник»</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto flex max-w-md items-center justify-center"
          >
            <div className="absolute -inset-20 rounded-full bg-gradient-to-r from-lunar/20 via-transparent to-glow/20 blur-3xl" />

            <div className="relative flex h-[420px] w-[420px] items-center justify-center rounded-full border border-white/10 bg-white/5 p-10 shadow-neon backdrop-blur-3xl">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_38%)]" />

              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-slate-950/80 via-slate-900/60 to-slate-800/40 p-6">
                <div className="flex h-full w-full items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-[#070b14]/80 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">

                  <img
                    src={logo}
                    alt="Midnight"
                    className="h-[220px] w-[220px] rounded-full object-cover shadow-[0_0_80px_rgba(94,148,255,0.25)]"
                  />

                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
