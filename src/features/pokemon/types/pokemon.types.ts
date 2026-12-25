export type PokemonType =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy'

export interface PokemonStat {
  name: string
  value: number
}

export interface Pokemon {
  id: number
  name: string
  species: string
  sprite?: string
  femaleSprite?: string | null
  shinySprite?: string | null
  shinyFemaleSprite?: string | null
  types: PokemonType[]
  stats: PokemonStat[]
  cry: string | null
  height: number // decimetres
  weight: number // hectograms
  abilities: { name: string; hidden: boolean }[]
}