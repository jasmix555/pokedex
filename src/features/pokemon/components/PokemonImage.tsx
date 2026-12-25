import { useEffect, useState, useRef, useCallback } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { getSpriteUrl } from '../utils/sprites'

interface PokemonImageProps {
  src?: string | null
  alt: string
  className?: string
  pokemonId?: number
}

export function PokemonImage({ src, alt, className, pokemonId }: PokemonImageProps) {
  // Requested sprite, then the plain animated one, then the still PNG
  const fallbackList = [
    ...new Set(
      [
        src,
        pokemonId ? getSpriteUrl(pokemonId) : null,
        pokemonId
          ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`
          : null,
      ].filter(Boolean) as string[]
    ),
  ]

  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [scale, setScale] = useState(1)
  const imgRef = useRef<HTMLImageElement | null>(null)

  // Animated sprites are cropped tight; scale them as if on the still sprites' 96px canvas
  const markLoaded = useCallback((img: HTMLImageElement) => {
    setScale(Math.min(1, Math.max(img.naturalWidth, img.naturalHeight) / 96))
    setLoaded(true)
  }, [])

  // Reset state whenever the sprite source changes
  useEffect(() => {
    setIndex(0)
    setLoaded(false)
    setFailed(false)
  }, [src, pokemonId])

  const currentSrc = fallbackList[index]
  const noSprite = !currentSrc || failed

  const handleError = useCallback(() => {
    setIndex(prev => {
      if (prev < fallbackList.length - 1) {
        setLoaded(false)
        return prev + 1
      }
      setFailed(true)
      return prev
    })
  }, [fallbackList.length])

  /**
   * Browser-cached images often finish loading *before* React attaches the
   * onLoad handler, so the event never fires and the image stays hidden behind
   * the skeleton forever. After each render we check img.complete directly and
   * resolve the loaded/error state ourselves.
   */
  useEffect(() => {
    const img = imgRef.current
    if (!img || !currentSrc) return

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded(img)
      } else {
        handleError()
      }
    }
  }, [currentSrc, index, handleError, markLoaded])

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      {!noSprite && (
        <img
          ref={imgRef}
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          draggable={false}
          className={`h-full w-full object-contain [image-rendering:pixelated] transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ scale }}
          onLoad={e => markLoaded(e.currentTarget)}
          onError={handleError}
        />
      )}

      {!loaded && !noSprite && (
        <Skeleton className="absolute inset-0 h-full w-full bg-zinc-100 rounded-none" />
      )}

      {noSprite && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-2 relative flex items-center justify-center rounded-full bg-zinc-300 shadow-inner"
            style={{ width: '100%', aspectRatio: '1' }}
          >
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border-6 border-zinc-400" />
            {/* Inner darker circle */}
            <div className="absolute rounded-full bg-zinc-400"
              style={{ width: '60%', height: '60%' }}
            />
            {/* Question mark */}
            <span className="relative z-10 font-black text-zinc-200 select-none"
              style={{ fontSize: 'clamp(14px, 4cqi, 28px)' }}
            >
              ?
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
