import { Volume2 } from 'lucide-react'

// The cry files are Ogg, which Safari before 18.4 can't play, so no button there
const canPlayOgg = new Audio().canPlayType('audio/ogg; codecs="vorbis"') !== ''

export function CryButton({ src }: { src: string }) {
  if (!canPlayOgg) return null

  const play = () => {
    const audio = new Audio(src)
    audio.volume = 0.4
    audio.play().catch(err => console.error('Failed to play cry', err))
  }

  return (
    <button
      type="button"
      onClick={play}
      className="flex h-7 cursor-pointer items-center gap-1 rounded border-2 border-[var(--dex-ink)] bg-white px-2 text-sm text-[var(--dex-ink)] hover:brightness-95 active:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dex-ink)]"
    >
      <Volume2 aria-hidden className="h-4 w-4" />
      Cry
    </button>
  )
}
