import type { ReactNode } from 'react'
import Logo from './Logo'

interface IProps {
  icon: ReactNode
  title: string
  children?: ReactNode
  action?: ReactNode
}

// One centred message on a plain page: verify email, access denied, page not found
const StatusScreen = ({ icon, title, children, action }: IProps) => (
  <div className="min-h-screen bg-paper flex items-center justify-center px-6">
    <div className="max-w-md text-center">
      <div className="flex justify-center">
        <Logo />
      </div>
      <div className="mx-auto mt-12 mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-brass text-deodar">
        {icon}
      </div>
      <h1 className="font-display text-3xl text-ink">{title}</h1>
      {children && <div className="mt-3 text-mute leading-relaxed">{children}</div>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  </div>
)

export default StatusScreen
