import { RefObject, useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollToTopButton({ target }: { target: RefObject<HTMLElement | null> }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = target.current
    if (!element) return
    const onScroll = () => setVisible(element.scrollTop > 400)

    element.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => element.removeEventListener('scroll', onScroll)
  }, [target])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => target.current?.scrollTo({ top: 0, behavior: 'smooth' })}
      className="absolute right-4 bottom-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded border-2 border-white bg-[var(--dex-ink)] text-white focus-visible:outline-2 focus-visible:outline-[var(--dex-lime)]"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
