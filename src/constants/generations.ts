export const GENERATIONS = {
  all: { label: 'National', range: null },
  gen1: { label: 'Kanto', range: [1, 151] },
  gen2: { label: 'Johto', range: [152, 251] },
  gen3: { label: 'Hoenn', range: [252, 386] },
  gen4: { label: 'Sinnoh', range: [387, 493] },
  gen5: { label: 'Unova', range: [494, 649] },
  gen6: { label: 'Kalos', range: [650, 721] },
  gen7: { label: 'Alola', range: [722, 809] },
  gen8: { label: 'Galar', range: [810, 905] },
  gen9: { label: 'Paldea', range: [906, 1025] },
} as const

export type GenerationKey = keyof typeof GENERATIONS
