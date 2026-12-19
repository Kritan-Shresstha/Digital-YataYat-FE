interface IProps {
  className?: string
  // colour of the nearest hill, so it can blend into whatever sits below the ridge
  ground?: string
  sun?: boolean
}

// A hand-drawn line of Himalayan peaks. Three layers, far to near.
const Ridge = ({ className = '', ground = 'var(--color-paper)', sun = false }: IProps) => (
  <svg
    viewBox="0 0 1440 320"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
  >
    {sun && (
      <circle cx="1090" cy="120" r="58" fill="none" stroke="#b8975a" strokeWidth="1.5" opacity="0.7" />
    )}
    <path
      d="M0 215 L120 168 L205 198 L340 112 L432 172 L520 138 L640 214 L765 88 L862 168 L936 136 L1062 206 L1180 124 L1292 184 L1440 146 V320 H0 Z"
      fill="#1d4d42"
    />
    <path
      d="M0 262 L150 214 L262 246 L402 198 L522 252 L682 204 L802 256 L942 214 L1082 262 L1222 220 L1342 252 L1440 232 V320 H0 Z"
      fill="#0f332c"
    />
    <path
      d="M0 296 L200 268 L382 292 L602 266 L822 297 L1042 270 L1262 295 L1440 278 V320 H0 Z"
      style={{ fill: ground }}
    />
  </svg>
)

export default Ridge
