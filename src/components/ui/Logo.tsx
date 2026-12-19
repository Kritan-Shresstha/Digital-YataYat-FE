import { Link } from 'react-router-dom'
import { SITE } from '../../constants/site'

interface IProps {
  tone?: 'dark' | 'light'
  to?: string
}

const Logo = ({ tone = 'dark', to = '/' }: IProps) => {
  const light = tone === 'light'
  return (
    <Link to={to} className="inline-flex items-center gap-3" aria-label={SITE.name}>
      <svg width="36" height="36" viewBox="0 0 34 34" aria-hidden="true">
        <rect x="0.75" y="0.75" width="32.5" height="32.5" rx="3" fill="none" stroke="#b8975a" strokeWidth="1.5" />
        <path d="M5.5 25 L12 13.5 L15.8 19.5 L20.5 9.5 L28.5 25 Z" fill={light ? '#d6bd86' : '#123b33'} />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-xl ${light ? 'text-white' : 'text-deodar'}`}>{SITE.name}</span>
        <span className="block font-deva text-[11px] text-brass mt-1">{SITE.nameNp}</span>
      </span>
    </Link>
  )
}

export default Logo
