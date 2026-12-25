import { PokemonType } from '../types/pokemon.types'

// Order matches PokeAPI type ids (1 = normal … 18 = fairy)
const TYPE_IDS: PokemonType[] = [
  'normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel',
  'fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy',
]

/** Type name badge from X/Y, the first games to have all 18 types. */
export function getTypeIcon(type: PokemonType): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-vi/x-y/${TYPE_IDS.indexOf(type) + 1}.png`
}
