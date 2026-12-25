interface PokemonSearchProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

export function PokemonSearch({ value, onChange, className = '' }: PokemonSearchProps) {
  return (
    <div className={`relative ${className}`}>
      <input
        aria-label="Search Pokémon by name"
        placeholder="Search by name…"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded border-2 border-white bg-[var(--dex-paper)] py-1 pr-8 pl-2 text-base text-[var(--dex-ink)] focus-visible:outline-2 focus-visible:outline-[var(--dex-lime)]"
      />

      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-lg leading-none text-zinc-600"
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  )
}
