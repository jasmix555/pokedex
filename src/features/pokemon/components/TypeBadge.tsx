import { PokemonType } from '../types/pokemon.types'
import { getTypeIcon } from '../utils/typeIcon'

export function TypeBadge({ type }: { type: PokemonType }) {
  return <img src={getTypeIcon(type)} alt={type} className="h-6 w-16 object-contain [image-rendering:pixelated]" />
}
