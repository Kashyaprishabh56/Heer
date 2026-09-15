import { ArrowRight, Heart } from 'lucide-react'

type IntroGateProps = {
  onOpen: () => void
  audioProblem: boolean
}

export function IntroGate({ onOpen, audioProblem }: IntroGateProps) {
  return (
    <section className="entry-gate" aria-labelledby="entry-title">
      <div className="entry-gate__glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center px-6 py-14 text-center">
        <p className="eyebrow text-wine-700">A small world, made only for you</p>
        <div className="envelope-mark mt-7" aria-hidden="true">
          <div className="envelope-mark__seal"><Heart size={20} fill="currentColor" /></div>
        </div>
        <h1 id="entry-title" className="mt-7 font-display text-5xl leading-[0.92] text-chocolate sm:text-7xl">
          For Heer,
          <span className="mt-3 block font-script text-wine-700">with all my love.</span>
        </h1>
        <p className="mt-7 max-w-md text-pretty text-base leading-7 text-chocolate/70 sm:text-lg">
          I saved a few memories, a few words, and one very important question inside.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button className="primary-button" type="button" onClick={onOpen}>
            Open & play your surprise <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="rounded-full border border-wine-700/30 bg-white/60 px-5 py-3 text-sm font-semibold text-wine-800 shadow-sm transition hover:border-wine-700/60 hover:bg-white/80"
            onClick={onOpen}
          >
            Play music now
          </button>
        </div>
        <p className="mt-5 text-xs tracking-wide text-chocolate/50">
          One tap to begin the song and open this little world.
        </p>
        {audioProblem && (
          <p className="mt-3 rounded-full bg-wine-100 px-4 py-2 text-sm text-wine-800" role="status">
            The music needs one more tap—use the player in the corner whenever you want to pause or replay it.
          </p>
        )}
      </div>
    </section>
  )
}
