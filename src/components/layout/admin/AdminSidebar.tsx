import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { MENU_ITEMS } from '../../../constants/menu'
import useAuthStore from '../../../store/authStore'
import { Cookies } from 'react-cookie'
import { TOKEN_NAMES } from '../../../constants/tokenName'
import Logo from '../../ui/Logo'

const cookies = new Cookies()

const AdminSidebar = () => {
  const { user, setUser } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    cookies.remove(TOKEN_NAMES.ACCESS_TOKEN)
    cookies.remove(TOKEN_NAMES.REFRESH_TOKEN)
    setUser(null)
    navigate('/login')
    // TODO logout api call 
    
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col bg-deodar-deep text-white md:flex">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Logo tone="light" to="/dashboard" />
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Admin">
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 border-l-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-brass bg-white/10 text-white'
                  : 'border-transparent text-white/65 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <span className="text-brass-light">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-brass text-sm font-semibold text-brass-light">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-xs capitalize text-white/55">{user?.role?.toLowerCase()}</p>
          </div>
          <button
            onClick={handleLogout}
            className="cursor-pointer text-white/55 transition-colors hover:text-white"
            title="Log out"
            aria-label="Log out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default AdminSidebar
