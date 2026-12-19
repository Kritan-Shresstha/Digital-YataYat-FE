import { useState } from 'react'
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Cookies } from 'react-cookie'
import { useQueryClient } from '@tanstack/react-query'
import Logo from '../../ui/Logo'
import Ridge from '../../ui/Ridge'
import useAuthStore from '../../../store/authStore'
import { useIsLoggedIn } from '../../../hook/useIsLoggedIn'
import { TOKEN_NAMES } from '../../../constants/tokenName'
import { SITE } from '../../../constants/site'

const cookies = new Cookies()

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Find a coach', to: '/trips' },
  { label: 'My tickets', to: '/my-bookings' },
  { label: 'Contact', to: '/contact' },
]

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, setUser } = useAuthStore()
  const loggedIn = useIsLoggedIn()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const handleLogout = () => {
    cookies.remove(TOKEN_NAMES.ACCESS_TOKEN)
    cookies.remove(TOKEN_NAMES.REFRESH_TOKEN)
    setUser(null)
    queryClient.clear() // forget tickets that belonged to the last person
    setMobileOpen(false)
    navigate('/')
  }

  const firstName = user?.name?.split(' ')[0]

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
      isActive ? 'border-primary text-deodar' : 'border-transparent text-mute hover:text-deodar'
    }`

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur print:hidden">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            {loggedIn ? (
              <>
                {user?.role === 'ADMIN' && (
                  <Link to="/dashboard" className="text-sm font-medium text-deodar hover:underline">
                    Admin desk
                  </Link>
                )}
                {firstName && <span className="text-sm text-mute">Hello, {firstName}</span>}
                <button
                  onClick={handleLogout}
                  className="cursor-pointer rounded-md border border-deodar px-4 py-2 text-sm font-medium text-deodar hover:bg-deodar/10"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-deodar hover:underline">
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-[#821d2d]"
                >
                  Create account
                </Link>
              </>
            )}
          </div>

          <button
            className="cursor-pointer p-2 text-deodar md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="space-y-1 border-t border-line bg-paper px-4 py-4 md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-deodar text-white' : 'text-ink hover:bg-deodar/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex gap-3 pt-3">
              {loggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex-1 cursor-pointer rounded-md border border-deodar py-2.5 text-sm font-medium text-deodar"
                >
                  Log out
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 rounded-md border border-deodar py-2.5 text-center text-sm font-medium text-deodar">
                    Log in
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 rounded-md bg-primary py-2.5 text-center text-sm font-medium text-white">
                    Create account
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="relative mt-20 bg-deodar-deep text-white/70 print:hidden">
        <Ridge ground="var(--color-deodar-deep)" className="absolute inset-x-0 -top-px h-16 w-full -translate-y-full" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm leading-relaxed">
              {SITE.name} sells seats on scheduled coach services run by licensed operators. Local microbuses and unscheduled vehicles are not listed.
            </p>
          </div>

          <div>
            <p className="font-display text-lg text-white">Travel</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/trips" className="hover:text-white">Find a coach</Link></li>
              <li><Link to="/my-bookings" className="hover:text-white">My tickets</Link></li>
              <li><Link to="/register" className="hover:text-white">Create an account</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-lg text-white">Help</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/contact" className="hover:text-white">Contact us</Link></li>
              <li>{SITE.email}</li>
              <li>{SITE.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Layout
