import { ReactNode, useEffect, useState } from 'react'

import { Pokemon, PokemonType } from '../types/pokemon.types'
import { fetchPokemonById } from '../api/pokemon.api'
import { DexEntry, fetchEvolutionChain, fetchSpecies, toDexEntry } from '../api/pokemonEvolution.api'
import { mapPokemon } from '../utils/mapPokemon'
import { getDefensiveMatchups } from '../utils/typeChart'
import { POKE_BALL, fallbackTo, plainSprite, stillSprite } from '../utils/sprites'
import { PokemonImage } from './PokemonImage'
import { ShinyButton } from './ShinyButton'
import { GenderButton } from './GenderButton'
import { TypeBadge } from './TypeBadge'
import { CryButton } from './CryButton'

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

interface Relative {
  id: number
  name: string
  details?: string
}

interface Props {
  selectedId: number | null
  onSelect: (id: number) => void
}

export function PokemonPanel({ selectedId, onSelect }: Props) {
  // The last Pokémon that loaded stays on screen until the next one is ready
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [evolutions, setEvolutions] = useState<Relative[]>([])
  const [forms, setForms] = useState<Relative[]>([])
  const [entry, setEntry] = useState<DexEntry | null>(null)
  const [shiny, setShiny] = useState(false)
  const [gender, setGender] = useState<'male' | 'female'>('male')

  useEffect(() => {
    if (selectedId === null) return
    let cancelled = false
    setFailed(false)
    fetchPokemonById(selectedId)
      .then(res => !cancelled && setPokemon(mapPokemon(res)))
      .catch(() => !cancelled && setFailed(true))
    return () => { cancelled = true }
  }, [selectedId, attempt])

  const species = pokemon?.species
  useEffect(() => {
    if (!species) return
    let cancelled = false
    setEvolutions([])
    setForms([])
    setEntry(null)

    async function load() {
      const data = await fetchSpecies(species!)
      if (cancelled) return
      setEntry(toDexEntry(data))
      setForms(
        data.varieties.map(v => ({
          id: Number(v.pokemon.url.split('/').filter(Boolean).pop()),
          name: v.pokemon.name,
        }))
      )
      if (!data.evolution_chain) return
      const chain = await fetchEvolutionChain(data.evolution_chain.url)
      if (!cancelled) setEvolutions(chain)
    }

    load().catch(err => console.error('Failed to load the entry, evolutions and forms', err))
    return () => { cancelled = true }
  }, [species])

  const frame = 'flex min-h-0 flex-1 flex-col overflow-hidden rounded bg-[var(--dex-paper)] text-[var(--dex-ink)]'

  if (!pokemon) {
    return (
      <aside aria-label="Pokémon details" aria-live="polite" className={frame}>
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
          <div className="dex-window flex aspect-square h-1/2 max-h-56 items-center justify-center">
            <img src={POKE_BALL} alt="" className="w-2/5 opacity-30 [image-rendering:pixelated]" />
          </div>
          {failed ? (
            <RetryButton onClick={() => setAttempt(a => a + 1)} />
          ) : (
            <p>{selectedId === null ? 'Choose a Pokémon from the list.' : 'Loading…'}</p>
          )}
        </div>
      </aside>
    )
  }

  const female = gender === 'female' && Boolean(pokemon.femaleSprite)
  const variant = shiny
    ? (female ? pokemon.shinyFemaleSprite ?? pokemon.shinySprite : pokemon.shinySprite)
    : (female ? pokemon.femaleSprite : null)
  const isStale = pokemon.id !== selectedId
  const total = pokemon.stats.reduce((sum, s) => sum + s.value, 0)

  const thumbnails = (list: Relative[]) => (
    <div className="flex flex-wrap gap-2">
      {list.map(item => (
        <button
          key={item.id}
          type="button"
          aria-current={item.id === pokemon.id}
          onClick={() => onSelect(item.id)}
          className="flex w-24 cursor-pointer flex-col items-center rounded-md border-2 border-zinc-300 bg-white p-1 text-center text-sm leading-tight hover:border-[var(--dex-ink)] aria-[current=true]:border-[var(--dex-green)] aria-[current=true]:bg-lime-100"
        >
          <img
            key={stillSprite(item.id, shiny, female)}
            src={stillSprite(item.id, shiny, female)}
            onError={fallbackTo(
              stillSprite(item.id, shiny),
              stillSprite(item.id),
              plainSprite(item.id),
              POKE_BALL
            )}
            alt=""
            className="h-16 w-16 [image-rendering:pixelated]"
          />
          <span className="capitalize">{item.name.replace(/-/g, ' ')}</span>
          {item.details && <span className="text-xs text-zinc-600">{item.details}</span>}
        </button>
      ))}
    </div>
  )

  return (
    <aside aria-label="Pokémon details" aria-live="polite" aria-busy={isStale} className={frame}>
      {failed && (
        <div className="p-2 text-center">
          <RetryButton onClick={() => setAttempt(a => a + 1)} />
        </div>
      )}

      {/* Keyed so a newly chosen Pokémon starts at the top */}
      <div
        key={pokemon.id}
        className={`dex-scroll flex min-h-0 flex-1 flex-col transition-opacity short:overflow-y-auto ${isStale && !failed ? 'opacity-50' : ''}`}
      >
        {/* Sprite area stays put; only what is below it scrolls */}
        <div className="flex shrink-0 items-start gap-3 border-b-4 border-[var(--dex-ink)] p-3 md:flex-col md:items-stretch md:gap-2">
          <div className="dex-window flex aspect-square w-28 shrink-0 items-center justify-center p-2 md:w-[min(14rem,30dvh)] md:self-center">
            <PokemonImage
              src={variant ?? pokemon.sprite}
              alt={pokemon.name}
              pokemonId={pokemon.id}
              className="h-full w-full"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <h2 className="dex-shadow flex flex-wrap items-center gap-x-2 rounded bg-[var(--dex-ink)] px-2 py-1 text-base text-white md:text-lg">
              <img src={POKE_BALL} alt="" className="h-6 w-6 [image-rendering:pixelated]" />
              {pokemon.id <= 10000 && <span className="tabular-nums">{String(pokemon.id).padStart(3, '0')}</span>}
              <span className="min-w-0 break-words capitalize">{pokemon.name.replace(/-/g, ' ')}</span>
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {pokemon.types.map(type => (
                <TypeBadge key={type} type={type} />
              ))}
              {pokemon.shinySprite && <ShinyButton shiny={shiny} onShinyChange={setShiny} />}
              {pokemon.cry && <CryButton src={pokemon.cry} />}
              {pokemon.femaleSprite && <GenderButton gender={gender} onGenderChange={setGender} />}
            </div>
          </div>
        </div>

        <div className="dex-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-3 short:flex-none short:overflow-visible">
          <Section title="Pokédex entry">
            {entry && (
              <div className="mb-2 space-y-1 border-b-2 border-zinc-300 pb-2 text-sm">
                <p className="text-zinc-600">{entry.genus}</p>
                <p>{entry.text}</p>
              </div>
            )}
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt>Height</dt>
              <dd>{pokemon.height ? `${(pokemon.height / 10).toFixed(1)} m` : '???'}</dd>
              <dt>Weight</dt>
              <dd>{pokemon.weight ? `${(pokemon.weight / 10).toFixed(1)} kg` : '???'}</dd>
              <dt>Abilities</dt>
              <dd>
                {pokemon.abilities.length === 0 && '???'}
                {pokemon.abilities.map(ability => (
                  <span key={`${ability.name}-${ability.hidden}`} className="block">
                    <span className="capitalize">{ability.name.replace(/-/g, ' ')}</span>
                    {ability.hidden && <span className="text-zinc-600"> (hidden)</span>}
                  </span>
                ))}
              </dd>
            </dl>
          </Section>

          <Section title="Type matchups">
            <Matchups types={pokemon.types} />
          </Section>

          <Section title="Base stats">
            <dl className="space-y-1">
              {pokemon.stats.map(stat => (
                <div key={stat.name} className="flex items-center gap-2 text-sm">
                  <dt className="w-16 shrink-0">{STAT_LABELS[stat.name] ?? stat.name}</dt>
                  <dd className="w-8 shrink-0 text-right tabular-nums">{stat.value}</dd>
                  <dd className="h-2.5 flex-1 bg-zinc-300">
                    <div
                      className={`h-full ${
                        stat.value >= 100 ? 'bg-emerald-500'
                        : stat.value >= 75 ? 'bg-sky-500'
                        : stat.value >= 50 ? 'bg-amber-400'
                        : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
                    />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-1 flex justify-between border-t-2 border-zinc-300 pt-1 text-sm">
              Total <span className="tabular-nums">{total}</span>
            </p>
          </Section>

          {evolutions.length > 1 && <Section title="Evolution">{thumbnails(evolutions)}</Section>}
          {forms.length > 1 && <Section title="Other forms">{thumbnails(forms)}</Section>}
        </div>
      </div>
    </aside>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="dex-shadow mb-2 border-l-4 border-[var(--dex-gold)] bg-zinc-600 px-2 py-0.5 text-sm text-white">
        {title}
      </h3>
      {children}
    </section>
  )
}

function Matchups({ types }: { types: PokemonType[] }) {
  const { weaknesses, resistances, immunities } = getDefensiveMatchups(types)
  const rows = [
    ['Weak to', weaknesses],
    ['Resists', resistances],
    ['Immune to', immunities],
  ] as const

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-3 text-sm">
      {rows.map(([label, list]) => list.length > 0 && (
        <div key={label} className="contents">
          {/* As tall as a badge, so the label centres on the first row */}
          <dt className="leading-6">{label}</dt>
          {/* Fixed-width cells keep the badges in the same columns in every row */}
          <dd className="grid grid-cols-[repeat(auto-fill,6.25rem)] gap-x-2 gap-y-1">
            {list.map(({ type, multiplier }) => (
              <span key={type} className="flex items-center gap-1 text-xs">
                <TypeBadge type={type} />×{multiplier}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function RetryButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded bg-[var(--dex-ink)] px-3 py-1 text-sm text-white"
    >
      Couldn't load it. Try again
    </button>
  )
}
