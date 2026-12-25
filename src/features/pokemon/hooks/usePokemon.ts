import { useEffect, useState } from 'react'

export interface PokemonEntry {
  id: number
  name: string
}

/** Every Pokémon's id and name in one request; alternate forms have ids above 10000. */
export function usePokemonIndex() {
  const [index, setIndex] = useState<PokemonEntry[]>([])
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setFailed(false)
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100000')
      .then(res => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then((data: { results: { name: string; url: string }[] }) =>
        setIndex(
          data.results.map(p => ({ name: p.name, id: Number(p.url.split('/').filter(Boolean).pop()) }))
        )
      )
      .catch(() => setFailed(true))
  }, [attempt])

  return { index, failed, retry: () => setAttempt(a => a + 1) }
}
