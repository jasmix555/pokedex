import { Star } from 'lucide-react'

interface Props {
  shiny: boolean
  onShinyChange: (shiny: boolean) => void
}

// Black/White mark a shiny Pokémon with a small red star, so the toggle does too
export function ShinyButton({ shiny, onShinyChange }: Props) {
  return (
    <button
      type="button"
      aria-pressed={shiny}
      onClick={() => onShinyChange(!shiny)}
      className="flex h-7 cursor-pointer items-center gap-1 rounded border-2 border-[var(--dex-ink)] bg-white px-2 text-sm text-[var(--dex-ink)] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dex-ink)] aria-pressed:border-[#b3261e] aria-pressed:bg-red-100"
    >
      <Star aria-hidden className={`h-4 w-4 text-[#f83838] ${shiny ? 'fill-current' : ''}`} />
      Shiny
    </button>
  )
}
