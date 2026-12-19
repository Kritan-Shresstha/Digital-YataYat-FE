import { Bus, Building2, Ticket, LayoutDashboardIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface MenuItem {
  label: string
  path: string
  icon: ReactNode
  end?: boolean
}

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Overview',
    path: '/dashboard',
    icon: <LayoutDashboardIcon size={18} />,
    end: true,
  },
  {
    label: 'Trips',
    path: '/dashboard/trips',
    icon: <Bus size={18} />,
  },
  {
    label: 'Operators',
    path: '/dashboard/operators',
    icon: <Building2 size={18} />,
  },
  {
    label: 'Bookings',
    path: '/dashboard/bookings',
    icon: <Ticket size={18} />,
  },
]
