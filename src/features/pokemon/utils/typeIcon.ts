import { PokemonType } from '../types/pokemon.types'

// Order matches PokeAPI type ids (1 = normal … 18 = fairy)
const TYPE_IDS: PokemonType[] = [
  'normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel',
  'fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy',
]

/** Type name badge from the games. Black/White has no Fairy, so that one is from X/Y. */
export function getTypeIcon(type: PokemonType): string {
  const game = type === 'fairy' ? 'generation-vi/x-y' : 'generation-v/black-white'
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/${game}/${TYPE_IDS.indexOf(type) + 1}.png`
}
