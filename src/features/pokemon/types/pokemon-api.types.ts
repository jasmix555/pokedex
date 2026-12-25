// Raw API response — mirrors PokeAPI exactly
export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonListItem {
  name: string
  url: string
}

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
  height: number
  weight: number

  sprites: SpriteSet & {
    other?: {
      'official-artwork'?: {
        front_default: string | null
      }
    }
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
