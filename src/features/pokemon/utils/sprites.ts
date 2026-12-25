const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites'
const BLACK_WHITE = `${SPRITES}/pokemon/versions/generation-v/black-white`

export const POKE_BALL = `${SPRITES}/items/poke-ball.png`

// ponytail: read once on load, reload to apply a changed OS setting
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const file = (id: number, shiny: boolean, female: boolean) =>
  `${shiny ? 'shiny/' : ''}${female ? 'female/' : ''}${id}`

/** Black/White-style still sprite (list rows, evolution and form thumbnails). */
export function stillSprite(id: number, shiny = false, female = false): string {
  return `${BLACK_WHITE}/${file(id, shiny, female)}.png`
}

/** Animated sprite for the selected Pokémon; still when the user asks for reduced motion. */
export function animatedSprite(id: number): string {
  return reducedMotion ? stillSprite(id) : `${BLACK_WHITE}/animated/${id}.gif`
}

export const plainSprite = (id: number) => `${SPRITES}/pokemon/${id}.png`

/** onError handler that walks through backup images until one loads. */
export function fallbackTo(...urls: string[]) {
  return (event: { currentTarget: HTMLImageElement }) => {
    const img = event.currentTarget
    const next = Number(img.dataset.fallback ?? 0)
    if (next >= urls.length) return
    img.dataset.fallback = String(next + 1)
    img.src = urls[next]
  }
}
