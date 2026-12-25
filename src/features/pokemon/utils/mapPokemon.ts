import { PokemonResponse } from '../types/pokemon-api.types'
import { Pokemon, PokemonType } from '../types/pokemon.types'
import { reducedMotion } from './sprites'

export function mapPokemon(apiPokemon: PokemonResponse): Pokemon {
  const still = apiPokemon.sprites
  const animated = reducedMotion
    ? undefined
    : still.versions?.['generation-v']?.['black-white']?.animated

  return {
    id: apiPokemon.id,
    name: apiPokemon.name,
    species: apiPokemon.species.name,
    sprite: animated?.front_default ?? still.front_default ?? '',
    femaleSprite: animated?.front_female ?? still.front_female ?? null,
    shinySprite: animated?.front_shiny ?? still.front_shiny ?? null,
    shinyFemaleSprite: animated?.front_shiny_female ?? still.front_shiny_female ?? null,
    types: apiPokemon.types
      .sort((a, b) => a.slot - b.slot)
      .map(t => t.type.name as PokemonType),
    stats: apiPokemon.stats.map(stat => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
    // "legacy" is the cry as the DS-era games played it; newer Pokémon only have "latest"
    cry: apiPokemon.cries?.legacy ?? apiPokemon.cries?.latest ?? null,
    height: apiPokemon.height,
    weight: apiPokemon.weight,
    abilities: apiPokemon.abilities.map(a => ({ name: a.ability.name, hidden: a.is_hidden })),
  }
}