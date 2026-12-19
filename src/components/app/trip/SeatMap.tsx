import { generateSeatLabels } from '../../../helper/seats'

interface IProps {
  totalSeats: number
  booked: string[]
  selected: string[]
  onToggle: (seat: string) => void
}

// 2 + 2 seats with an aisle. The row number sits in the aisle.
const SeatMap = ({ totalSeats, booked, selected, onToggle }: IProps) => {
  const labels = generateSeatLabels(totalSeats)
  const rows: string[][] = []
  for (let i = 0; i < labels.length; i += 4) rows.push(labels.slice(i, i + 4))

  const seatButton = (label: string) => {
    const isBooked = booked.includes(label)
    const isSelected = selected.includes(label)

    let style = 'border-deodar/30 bg-ticket text-ink hover:border-primary'
    if (isSelected) style = 'border-primary bg-primary text-white'
    if (isBooked) style = 'cursor-not-allowed border-line bg-line/60 text-mute/60 line-through'

    return (
      <button
        key={label}
        type="button"
        disabled={isBooked}
        aria-pressed={isSelected}
        aria-label={`Seat ${label}, ${isBooked ? 'taken' : isSelected ? 'selected' : 'free'}`}
        onClick={() => onToggle(label)}
        className={`h-10 w-10 cursor-pointer rounded-sm border text-xs font-medium transition-colors ${style}`}
      >
        {label}
      </button>
    )
  }

  return (
    <div>
      <div className="mx-auto w-fit rounded-t-3xl rounded-b-md border border-line bg-paper px-5 pb-5 pt-4">
        <p className="mb-4 text-center text-xs text-mute">Front of the coach</p>
        <div className="space-y-2">
          {rows.map((row, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="flex gap-2">{row.slice(0, 2).map(seatButton)}</div>
              <span className="w-6 text-center text-[11px] text-mute/70">{index + 1}</span>
              <div className="flex gap-2">{row.slice(2).map(seatButton)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-5 text-xs text-mute">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-sm border border-deodar/30 bg-ticket" /> Free
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-sm border border-primary bg-primary" /> Yours
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-sm border border-line bg-line/60" /> Taken
        </span>
      </div>
    </div>
  )
}

export default SeatMap
