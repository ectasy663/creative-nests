/** Illustrated portrait, so no real person's photo stands in for a client. */
export type AvatarLook = {
  bg: string
  skin: string
  outfit: string
  hair: 'long' | 'bun' | 'short' | 'side' | 'turban'
  /** Turban colour. */
  accent?: string
  bindi?: boolean
  beard?: boolean
  moustache?: boolean
  glasses?: boolean
}

const HAIR = '#1F1410'

export function TestimonialAvatar({ look }: { look: AvatarLook }) {
  const { bg, skin, outfit, hair, accent, bindi, beard, moustache, glasses } = look
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true" focusable="false">
      <rect width="64" height="64" fill={bg} />
      {hair === 'long' && <path d="M15 30C13 10 51 10 49 30L52 56H12Z" fill={HAIR} />}
      {hair === 'bun' && <circle cx="32" cy="10" r="7" fill={HAIR} />}
      <path d="M8 66C8 50 20 47 32 47S56 50 56 66Z" fill={outfit} />
      <path d="M26 40H38V48C38 53 26 53 26 48Z" fill={skin} />
      <ellipse cx="32" cy="31" rx="13" ry="15" fill={skin} />
      {beard && <path d="M19 32C19 50 26 50 32 50S45 50 45 32C43 38 39 39 32 39S21 38 19 32Z" fill={HAIR} />}
      {(hair === 'long' || hair === 'bun') && <path d="M18 31C17 10 47 10 46 31C44 23 38 19 32 17C26 19 20 23 18 31Z" fill={HAIR} />}
      {hair === 'short' && <path d="M18 28C15 9 49 9 46 28C44 22 41 21 32 21S20 22 18 28Z" fill={HAIR} />}
      {hair === 'side' && <path d="M18 29C14 10 45 6 47 27C44 22 35 23 27 18C24 22 19 23 18 29Z" fill={HAIR} />}
      {hair === 'turban' && (
        <>
          <path d="M16 26C10 4 54 4 48 26C42 19 37 17 32 14C27 17 22 19 16 26Z" fill={accent} />
          <path d="M18 18L40 9M46 18L30 8" stroke="#1E293B" strokeOpacity="0.3" strokeWidth="1.5" />
        </>
      )}
      <circle cx="27" cy="31" r="1.7" fill={HAIR} />
      <circle cx="37" cy="31" r="1.7" fill={HAIR} />
      {glasses && (
        <g fill="none" stroke="#1E293B" strokeWidth="1.3">
          <circle cx="27" cy="31" r="4.2" />
          <circle cx="37" cy="31" r="4.2" />
          <path d="M31.2 31H32.8" />
        </g>
      )}
      {bindi && <circle cx="32" cy="25" r="1.4" fill="#C81E3A" />}
      {moustache && <path d="M26 38C28 35.5 31 36 32 37C33 36 36 35.5 38 38C35 39 33 38.6 32 38C31 38.6 29 39 26 38Z" fill={HAIR} />}
      <path d="M28 40.5Q32 43.5 36 40.5" fill="none" stroke={beard ? '#F5D0C0' : '#8A3B2E'} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
