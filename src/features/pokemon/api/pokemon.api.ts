import { PokemonResponse } from '../types/pokemon-api.types'

export async function fetchPokemonById(id: number) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

  if (!res.ok) {
    throw new Error('Failed to fetch Pokémon')
  }

  const data: PokemonResponse = await res.json()
  return data
}
