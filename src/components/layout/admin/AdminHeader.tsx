import { Link, NavLink } from 'react-router-dom'
import { MENU_ITEMS } from '../../../constants/menu'
import useAuthStore from '../../../store/authStore'

const AdminHeader = () => {
  const user = useAuthStore((s) => s.user)

  return (
    <header className="flex-shrink-0 border-b border-line bg-ticket">
      <div className="flex h-16 items-center justify-between px-4 sm:px-8">
        <p className="text-sm text-mute">
          Signed in as <span className="font-medium text-ink">{user?.name}</span>
        </p>
        <Link to="/" className="text-sm font-semibold text-primary hover:underline">
          View the public site
        </Link>
      </div>

      {/* the sidebar is hidden on small screens, so the links move here */}
      <nav className="flex gap-1 overflow-x-auto border-t border-line px-3 py-2 md:hidden" aria-label="Admin">
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ${
                isActive ? 'bg-deodar text-white' : 'text-mute hover:bg-deodar/10'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default AdminHeader
