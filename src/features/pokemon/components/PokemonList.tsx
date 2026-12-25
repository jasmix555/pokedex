import { useEffect, useRef } from 'react'
import { PokemonEntry } from '../hooks/usePokemon'
import { POKE_BALL, fallbackTo, plainSprite, stillSprite } from '../utils/sprites'

interface Props {
  entries: PokemonEntry[]
  selectedId: number | null
  onSelect: (id: number) => void
}

export function PokemonList({ entries, selectedId, onSelect }: Props) {
  const selectedRef = useRef<HTMLButtonElement>(null)

  // Keep the highlight in view when the panel jumps to an evolution or form
  useEffect(() => {
    selectedRef.current?.scrollIntoView({ block: 'nearest' })
  }, [selectedId])

  return (
    <ul className="space-y-1">
      {entries.map(({ id, name }) => (
        <li key={id} className="dex-row">
          <button
            ref={id === selectedId ? selectedRef : undefined}
            type="button"
            aria-current={id === selectedId}
            onClick={() => onSelect(id)}
            className="dex-shadow flex h-12 w-full cursor-pointer items-center gap-3 rounded-l-full rounded-r-md bg-[var(--dex-ink)] pr-3 pl-2 text-left text-base text-white hover:brightness-125 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white aria-[current=true]:bg-[var(--dex-green)]"
          >
            <span className="dex-hex flex h-10 w-14 shrink-0 bg-[var(--dex-gold)] p-0.5">
              <span className="dex-hex flex h-full w-full items-center justify-center overflow-hidden bg-zinc-700">
                <img
                  src={stillSprite(id)}
                  onError={fallbackTo(plainSprite(id), POKE_BALL)}
                  alt=""
                  loading="lazy"
                  className="h-14 w-14 max-w-none [image-rendering:pixelated]"
                />
              </span>
            </span>
            <img src={POKE_BALL} alt="" loading="lazy" className="h-7 w-7 shrink-0 [image-rendering:pixelated]" />
            <span className="w-10 shrink-0 tabular-nums">
              {id > 10000 ? '---' : String(id).padStart(3, '0')}
            </span>
            <span className="truncate capitalize">{name.replace(/-/g, ' ')}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
