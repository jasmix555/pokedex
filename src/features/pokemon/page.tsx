import { useMemo, useRef, useState } from 'react'

import { usePokemonIndex } from './hooks/usePokemon'
import { PokemonList } from './components/PokemonList'
import { PokemonPanel } from './components/PokemonPanel'
import { PokemonSearch } from './components/PokemonSearch'
import { PokemonFilter } from './components/PokemonFilter'
import { DeviceBase } from './components/DeviceBase'
import { closestNames } from './utils/closestNames'

import { GENERATIONS, GenerationKey } from '@/constants/generations'
import { ScrollToTopButton } from '@/components/ScrollToTopButton'

const LAST_SPECIES_ID = 1025

export default function PokedexPage() {
  const [search, setSearch] = useState('')
  const [generation, setGeneration] = useState<GenerationKey>('all')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const { index, failed, retry } = usePokemonIndex()

  const { label: region, range } = GENERATIONS[generation]
  const query = search.trim().toLowerCase().replace(/\s+/g, '-')

  const { shown, outside, suggestions } = useMemo(() => {
    const inRegion = (id: number) => !range || (id >= range[0] && id <= range[1])
    // Browsing lists one entry per species; searching also finds alternate forms
    const matches = index.filter(p => (query ? p.name.includes(query) : p.id <= LAST_SPECIES_ID))
    return {
      shown: matches.filter(p => inRegion(p.id)),
      outside: query ? matches.filter(p => !inRegion(p.id)) : [],
      suggestions: query && matches.length === 0 ? closestNames(query, index.map(p => p.name)) : [],
    }
  }, [index, query, range])

  const scrollListToTop = () => listRef.current?.scrollTo({ top: 0 })

  return (
    <div className="dex-field h-dvh p-2 pb-3 md:p-4">
      <div className="dex-device relative mx-auto flex h-full max-w-5xl flex-col p-2 md:p-3">
        {/* Two screens: stacked on phones, side by side when there is room */}
        <main className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)] short:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] short:grid-rows-[minmax(0,1fr)]">
          <div className="dex-screen flex min-h-0 flex-col">
            <PokemonPanel selectedId={selectedId} onSelect={setSelectedId} />
          </div>

          <div className="dex-screen flex min-h-0 flex-col">
            <div className="dex-field flex min-h-0 flex-1 flex-col overflow-hidden rounded">
              <header className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-[var(--dex-ink)] p-2 text-white">
                <h1 className="dex-shadow sr-only border-l-4 border-[var(--dex-gold)] pl-2 text-xl md:not-sr-only md:pl-2 short:sr-only">
                  {generation === 'all' ? 'National' : region} Pokédex
                </h1>
                <div className="flex min-w-60 flex-1 gap-2">
                  <PokemonSearch
                    value={search}
                    onChange={value => { setSearch(value); scrollListToTop() }}
                    className="min-w-0 flex-1"
                  />
                  <PokemonFilter
                    value={generation}
                    onChange={value => { setGeneration(value); scrollListToTop() }}
                  />
                </div>
              </header>

              <section aria-label="Pokémon list" className="relative min-h-0 flex-1 p-1">
                <div ref={listRef} className="dex-scroll h-full overflow-y-auto pr-1">
                  {failed && (
                    <Notice>
                      Couldn't reach PokéAPI. Check your connection.{' '}
                      <button type="button" onClick={retry} className="cursor-pointer underline">
                        Try again
                      </button>
                    </Notice>
                  )}

                  <PokemonList entries={shown} selectedId={selectedId} onSelect={setSelectedId} />

                  {index.length > 0 && shown.length === 0 && (
                    <Notice>
                      {outside.length > 0
                        ? `Not in ${region}.`
                        : `No Pokémon called "${search}".`}
                      {suggestions.length > 0 && (
                        <span className="mt-1 block">
                          Did you mean{' '}
                          {suggestions.map(name => (
                            <button
                              key={name}
                              type="button"
                              onClick={() => setSearch(name)}
                              className="mr-2 cursor-pointer capitalize underline"
                            >
                              {name.replace(/-/g, ' ')}
                            </button>
                          ))}
                        </span>
                      )}
                    </Notice>
                  )}

                  {outside.length > 0 && (
                    <>
                      <p className="dex-shadow my-2 text-sm text-white">Found outside {region}</p>
                      <PokemonList entries={outside} selectedId={selectedId} onSelect={setSelectedId} />
                    </>
                  )}
                </div>

                <ScrollToTopButton target={listRef} />
              </section>

              <footer className="bg-[var(--dex-ink)] px-3 py-1 text-right text-sm text-white">
                {index.length === 0 ? (failed ? 'Offline' : 'Loading…') : `${shown.length} Pokémon`}
              </footer>
            </div>
          </div>
        </main>

        <DeviceBase />
      </div>
    </div>
  )
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 rounded bg-[var(--dex-paper)] px-3 py-2 text-sm text-[var(--dex-ink)]">{children}</p>
  )
}
