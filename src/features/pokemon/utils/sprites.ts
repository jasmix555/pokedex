const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

// ponytail: read once on load, reload to apply a changed OS setting
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Animated Black/White-style pixel sprite, or the still PNG for reduced motion. */
export function getSpriteUrl(id: number, shiny = false, gender: 'male' | 'female' = 'male'): string {
  const file = `${shiny ? 'shiny/' : ''}${gender === 'female' ? 'female/' : ''}${id}`
  return reducedMotion
    ? `${BASE}/${file}.png`
    : `${BASE}/versions/generation-v/black-white/animated/${file}.gif`
}
