type BadgeVariant = 'default' | 'success' | 'danger' | 'warning' | 'info'

interface IProps {
  name: string
  variant?: BadgeVariant
  age?: number
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-brass/20 text-[#6b5326]',
  success: 'bg-emerald-100 text-emerald-800',
  danger:  'bg-red-100 text-primary',
  warning: 'bg-amber-100 text-amber-800',
  info:    'bg-deodar/10 text-deodar',
}

const Badge = ({ name, variant = 'default' }: IProps) => {
  return (
    <span className={`inline-block rounded-sm px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]}`}>
      {name}
    </span>
  )
}

export default Badge
