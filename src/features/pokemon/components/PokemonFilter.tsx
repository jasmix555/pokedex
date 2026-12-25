import { GENERATIONS, GenerationKey } from "@/constants/generations"

interface Props {
  value: GenerationKey
  onChange: (value: GenerationKey) => void
}

export function PokemonFilter({ value, onChange }: Props) {
  return (
    <select
      aria-label="Region"
      value={value}
      onChange={e => onChange(e.target.value as GenerationKey)}
      className="shrink-0 cursor-pointer rounded border-2 border-white bg-[var(--dex-paper)] px-2 py-1 text-base text-[var(--dex-ink)] focus-visible:outline-2 focus-visible:outline-[var(--dex-lime)]"
    >
      {(Object.keys(GENERATIONS) as GenerationKey[]).map(key => (
        <option key={key} value={key}>
          {GENERATIONS[key].label}
        </option>
      ))}
    </select>
  )
}
