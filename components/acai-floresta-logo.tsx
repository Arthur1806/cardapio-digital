/*
 * Açaí Floresta wordmark: three leaves over a cluster of açaí berries, then
 * "Açaí" in purple and "floresta" in green, with the address underneath.
 * Drawn after the cup print; swap for the official vector when there is one.
 */

const PURPLE = "#5b1a72"
const GREEN = "#3e8a3a"

export function AcaiFlorestaMark({ size = 40 }: { size?: number }) {
  const leaf = "M20 3.5C25 8.5 25 15 20 20.5 15 15 15 8.5 20 3.5Z"
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d={leaf} fill={GREEN} />
      <path d={leaf} fill={GREEN} transform="rotate(-58 20 21)" />
      <path d={leaf} fill={GREEN} transform="rotate(58 20 21)" />
      <path d="M20 6v14" stroke="#fff" strokeOpacity=".45" strokeWidth="1" fill="none" />
      <circle cx="15.6" cy="26" r="3.6" fill={PURPLE} />
      <circle cx="24.4" cy="26" r="3.6" fill={PURPLE} />
      <circle cx="20" cy="31.8" r="3.6" fill={PURPLE} />
      <circle cx="14.6" cy="24.9" r="1" fill="#fff" fillOpacity=".55" />
      <circle cx="23.4" cy="24.9" r="1" fill="#fff" fillOpacity=".55" />
      <circle cx="19" cy="30.7" r="1" fill="#fff" fillOpacity=".55" />
    </svg>
  )
}

export default function AcaiFlorestaLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }} aria-label="Açaí Floresta, 303 Norte, Brasília" role="img">
      <AcaiFlorestaMark size={42} />
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 22, letterSpacing: "-.02em" }}>
          <span style={{ fontWeight: 800, color: PURPLE }}>Açaí</span>
          <span style={{ fontWeight: 500, color: GREEN }}>floresta</span>
        </div>
        <div style={{ fontSize: 10.5, fontWeight: 500, marginTop: 4, letterSpacing: ".04em", color: "var(--color-muted-foreground)" }}>
          303 NORTE · BRASÍLIA
        </div>
      </div>
    </div>
  )
}
