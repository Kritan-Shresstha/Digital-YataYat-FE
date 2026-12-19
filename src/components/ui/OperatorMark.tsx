import type { IOperator } from '../../types/operator'

interface IProps {
  operator: IOperator | null
  size?: number
}

// The operator's logo, or its initials in a brass frame when there is no logo yet
const OperatorMark = ({ operator, size = 40 }: IProps) => {
  const style = { width: size, height: size }

  if (operator?.image_url) {
    return (
      <img
        src={operator.image_url}
        alt=""
        style={style}
        className="rounded-sm border border-line bg-white object-contain p-0.5"
      />
    )
  }

  const initials = (operator?.name ?? '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <span
      style={style}
      className="inline-flex shrink-0 items-center justify-center rounded-sm border border-brass bg-deodar font-display text-sm text-brass-light"
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export default OperatorMark
