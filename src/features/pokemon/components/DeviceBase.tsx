/** Lower end of the Unova Pokédex: the Poké Ball dome, speaker dots and side slots. Decoration only. */
export function DeviceBase() {
  return (
    <div aria-hidden className="mt-2 shrink-0 short:hidden">
      <svg viewBox="0 0 300 80" className="relative z-10 mx-auto -mb-0.5 block h-12 md:h-16">
        {/* Only the arc is outlined, so the dome flows into the face below */}
        <path d="M4 80 A146 76 0 0 1 296 80" fill="var(--dex-accent)" stroke="var(--dex-outline)" strokeWidth="5" />
        <path d="M150 42 L64 80 M150 42 L236 80" stroke="var(--dex-outline)" strokeWidth="12" />
        <circle cx="150" cy="42" r="24" fill="var(--dex-outline)" />
        <circle cx="150" cy="42" r="16" fill="#f6f6f2" />
      </svg>

      <div className="flex h-6 items-center justify-between rounded-b-xl border-2 border-[var(--dex-outline)] bg-[var(--dex-accent)] px-4">
        <span className="h-2 w-8 rounded-sm bg-[var(--dex-outline)]" />
        <span className="flex gap-3">
          {[0, 1, 2].map(dot => (
            <span key={dot} className="h-2 w-2 rounded-full bg-[var(--dex-outline)]" />
          ))}
        </span>
        <span className="h-2 w-8 rounded-sm bg-[var(--dex-outline)]" />
      </div>
    </div>
  )
}
