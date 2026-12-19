import { Link } from 'react-router-dom'
import type { ITrip } from '../../../types/trip'
import OperatorMark from '../../ui/OperatorMark'
import { addMinutes, formatDate, formatDuration, formatNpr, formatTime } from '../../../helper/format'

interface IProps {
  trip: ITrip
}

// One departure, drawn like a paper ticket: the route on the left, the fare on the tear-off stub
const TripCard = ({ trip }: IProps) => {
  const soldOut = trip.seatsLeft <= 0
  const fewLeft = !soldOut && trip.seatsLeft <= 6

  return (
    <article className="relative flex flex-col rounded-md border border-line bg-ticket sm:flex-row">
      <div className="flex-1 p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <OperatorMark operator={trip.operator} size={38} />
          <div className="min-w-0">
            <p className="truncate font-semibold leading-tight">{trip.operator?.name}</p>
            <p className="text-sm text-mute">{trip.vehicleType}</p>
          </div>
        </div>

        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
          <div>
            <p className="font-display text-2xl leading-none">{formatTime(trip.departure)}</p>
            <p className="mt-2 text-sm text-mute">{trip.from}</p>
          </div>

          <div className="px-1">
            <p className="mb-2 text-center text-xs text-mute">{formatDuration(trip.durationMinutes)}</p>
            <div className="relative h-px bg-brass">
              <span className="absolute -left-0.5 -top-[3px] h-[7px] w-[7px] rounded-full border border-brass bg-ticket" />
              <span className="absolute -right-0.5 -top-[3px] h-[7px] w-[7px] rounded-full bg-brass" />
            </div>
          </div>

          <div className="text-right">
            <p className="font-display text-2xl leading-none">
              {formatTime(addMinutes(trip.departure, trip.durationMinutes))}
            </p>
            <p className="mt-2 text-sm text-mute">{trip.to}</p>
          </div>
        </div>

        <p className="mt-5 text-sm text-mute">
          {formatDate(trip.departure)}
          {trip.amenities.length > 0 && (
            <span className="ml-3">{trip.amenities.slice(0, 3).join(', ')}</span>
          )}
        </p>
      </div>

      {/* tear-off stub */}
      <div className="relative flex items-center justify-between gap-4 border-t border-dashed border-line p-5 sm:w-60 sm:flex-col sm:justify-center sm:border-l sm:border-t-0 sm:p-6">
        <span aria-hidden="true" className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-paper" />
        <span aria-hidden="true" className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full bg-paper sm:-bottom-2.5 sm:-left-2.5 sm:right-auto sm:top-auto" />

        <div className="sm:text-center">
          <p className="font-display text-3xl leading-none">{formatNpr(trip.price)}</p>
          <p className="mt-1.5 text-sm text-mute">per seat</p>
        </div>

        <div className="text-right sm:w-full sm:text-center">
          {!soldOut && (
            <p className={`mb-2 text-sm ${fewLeft ? 'font-semibold text-primary' : 'text-mute'}`}>
              {trip.seatsLeft} {trip.seatsLeft === 1 ? 'seat' : 'seats'} left
            </p>
          )}
          {soldOut ? (
            <span className="inline-flex h-10 w-full items-center justify-center rounded-md bg-line px-5 text-sm font-medium text-mute">
              Sold out
            </span>
          ) : (
            <Link
              to={`/trips/${trip._id}`}
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-white hover:bg-[#821d2d]"
            >
              Choose seats
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

export default TripCard
