import type { ReactNode } from 'react'
import Logo from '../../ui/Logo'
import Ridge from '../../ui/Ridge'

interface IProps {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

// Shared frame for login and register: a mountain panel on the left, the form on the right
const AuthShell = ({ title, subtitle, children, footer }: IProps) => (
  <div className="min-h-screen lg:grid lg:grid-cols-[5fr_6fr]">
    <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-deodar-deep p-12 text-white">
      <Logo tone="light" />

      <div className="relative z-10 max-w-sm pb-40">
        <p className="font-display text-4xl leading-tight">
          Your seat is waiting on the Prithvi Highway.
        </p>
        <p className="mt-5 text-white/70 leading-relaxed">
          One account for every coach you take. Your tickets stay here, ready to show at the boarding point.
        </p>
      </div>

      <Ridge sun ground="var(--color-deodar-deep)" className="absolute inset-x-0 bottom-0 h-64 w-full" />
    </aside>

    <main className="flex min-h-screen items-center justify-center px-6 py-12 lg:min-h-0">
      <div className="w-full max-w-md">
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <h1 className="font-display text-3xl text-ink">{title}</h1>
        <p className="mt-2 mb-8 text-mute">{subtitle}</p>
        {children}
        {footer && <div className="mt-8 border-t border-line pt-6 text-sm text-mute">{footer}</div>}
      </div>
    </main>
  </div>
)

export default AuthShell
