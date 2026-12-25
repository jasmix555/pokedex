// Raw API response — mirrors PokeAPI exactly
export interface SpriteSet {
  front_default: string | null
  front_female: string | null
  front_shiny: string | null
  front_shiny_female: string | null
}

// Used when fetching individual Pokémon
export interface PokemonResponse {
  id: number
  name: string
  species: { name: string }
  height: number
  weight: number
  cries?: { latest: string | null; legacy: string | null }
  abilities: { is_hidden: boolean; ability: { name: string } }[]

  sprites: SpriteSet & {
    versions?: {
      'generation-v'?: {
        'black-white'?: {
          animated?: SpriteSet
        }
      }
    }
  }

  types: {
    slot: number
    type: {
      name: string
    }
  }[]

  stats: {
    base_stat: number
    stat: {
      name: string
    }
  }[]
}
