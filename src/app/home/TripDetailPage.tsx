import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import Input from '../../components/forms/Input'
import Button from '../../components/ui/Button'
import OperatorMark from '../../components/ui/OperatorMark'
import SeatMap from '../../components/app/trip/SeatMap'
import { useGetTripById } from '../../hook/api/useTrip'
import { useCreateBooking } from '../../hook/api/useBooking'
import { useIsLoggedIn } from '../../hook/useIsLoggedIn'
import useAuthStore from '../../store/authStore'
import { bookingFormSchema } from '../../schemas/booking'
import type { BookingFormData } from '../../schemas/booking'
import { MAX_SEATS_PER_BOOKING } from '../../constants/site'
import { addMinutes, formatDateLong, formatDuration, formatNpr, formatTime } from '../../helper/format'

const TripDetailPage = () => {
  const { id = '' } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const loggedIn = useIsLoggedIn()
  const user = useAuthStore((s) => s.user)

  const { data: trip, isLoading, isError } = useGetTripById(id)
  const { mutateAsync: createBooking, isPending } = useCreateBooking()
  const [selected, setSelected] = useState<string[]>([])

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: { passengerName: user?.name ?? '', phone: '' },
  })

  if (isLoading) {
    return <p className="mx-auto max-w-5xl px-4 py-20 text-mute">Loading coach details…</p>
  }

  if (isError || !trip) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <p className="font-display text-3xl text-ink">We could not find that coach</p>
        <Link to="/trips" className="mt-4 inline-block font-semibold text-primary hover:underline">
          See all coaches
        </Link>
      </div>
    )
  }

  const onSale = trip.is_active && new Date(trip.departure).getTime() > Date.now()
  const arrival = addMinutes(trip.departure, trip.durationMinutes)
  const total = trip.price * selected.length

  function toggleSeat(seat: string) {
    setSelected((current) => {
      if (current.includes(seat)) return current.filter((item) => item !== seat)
      if (current.length >= MAX_SEATS_PER_BOOKING) {
        toast.error(`You can reserve up to ${MAX_SEATS_PER_BOOKING} seats at a time`)
        return current
      }
      return [...current, seat].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    })
  }

  async function onSubmit(data: BookingFormData) {
    if (selected.length === 0) {
      toast.error('Choose at least one seat first')
      return
    }
    const booking = await createBooking({
      tripId: id,
      seats: selected,
      passengerName: data.passengerName,
      phone: data.phone,
    })
    navigate(`/bookings/${booking._id}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/trips" className="text-sm font-semibold text-primary hover:underline">
        All coaches
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_390px]">
        {/* the coach */}
        <div>
          <div className="flex items-center gap-3">
            <OperatorMark operator={trip.operator} size={44} />
            <div>
              <p className="font-semibold leading-tight">{trip.operator?.name}</p>
              <p className="text-sm text-mute">{trip.vehicleType}</p>
            </div>
          </div>

          <h1 className="mt-6 font-display text-4xl text-ink sm:text-5xl">
            {trip.from} to {trip.to}
          </h1>
          <p className="mt-2 text-mute">{formatDateLong(trip.departure)}</p>

          {/* timeline */}
          <div className="mt-8 rounded-md border border-line bg-ticket p-6">
            <div className="grid grid-cols-[auto_1fr] gap-x-5">
              <div className="flex flex-col items-center">
                <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-brass bg-ticket" />
                <span className="my-1 w-px flex-1 bg-brass/60" />
                <span className="mb-1.5 h-2.5 w-2.5 rounded-full bg-brass" />
              </div>
              <div className="space-y-8">
                <div>
                  <p className="font-display text-2xl leading-none">{formatTime(trip.departure)}</p>
                  <p className="mt-1.5 font-medium">{trip.from}</p>
                  {trip.boardingPoint && <p className="text-sm text-mute">Boarding at {trip.boardingPoint}</p>}
                </div>
                <div>
                  <p className="font-display text-2xl leading-none">{formatTime(arrival)}</p>
                  <p className="mt-1.5 font-medium">{trip.to}</p>
                  {trip.droppingPoint && <p className="text-sm text-mute">Dropping at {trip.droppingPoint}</p>}
                </div>
              </div>
            </div>
            <p className="mt-6 border-t border-dashed border-line pt-4 text-sm text-mute">
              Travel time {formatDuration(trip.durationMinutes)}. Please arrive 30 minutes before departure.
            </p>
          </div>

          {trip.amenities.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl text-ink">On board</h2>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {trip.amenities.map((item) => (
                  <li key={item} className="border-b border-line py-2 text-ink">{item}</li>
                ))}
              </ul>
            </div>
          )}

          {trip.description && (
            <div className="mt-10">
              <h2 className="font-display text-2xl text-ink">About this coach</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-mute">{trip.description}</p>
            </div>
          )}

          {trip.image_urls.length > 0 && (
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {trip.image_urls.slice(0, 3).map((url) => (
                <img key={url} src={url} alt={`${trip.operator?.name ?? 'Coach'}`} className="aspect-[4/3] w-full rounded-md object-cover" />
              ))}
            </div>
          )}
        </div>

        {/* choose seats */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md border border-line bg-ticket p-6">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl text-ink">Choose your seats</h2>
              <p className="text-sm text-mute">{trip.seatsLeft} left</p>
            </div>
            <p className="mb-6 mt-1 text-sm text-mute">{formatNpr(trip.price)} per seat</p>

            <SeatMap
              totalSeats={trip.totalSeats}
              booked={trip.seatsBooked}
              selected={selected}
              onToggle={toggleSeat}
            />

            {!onSale ? (
              <p className="mt-6 rounded-md bg-paper p-4 text-sm text-mute">
                This coach has already left or is no longer on sale.
              </p>
            ) : !loggedIn ? (
              <div className="mt-6 border-t border-dashed border-line pt-6">
                <p className="mb-4 text-sm text-mute">Log in to reserve your seats. You can look around without an account.</p>
                <Link
                  to={`/login?next=${encodeURIComponent(location.pathname)}`}
                  className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary font-medium text-white hover:bg-[#821d2d]"
                >
                  Log in to reserve
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 border-t border-dashed border-line pt-6">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-mute">Seats</span>
                  <span className="font-medium">{selected.length > 0 ? selected.join(', ') : 'None chosen yet'}</span>
                </div>

                <Input
                  label="Passenger name"
                  placeholder="As it appears on your ID"
                  error={errors.passengerName?.message}
                  {...register('passengerName')}
                />
                <Input
                  label="Mobile number"
                  type="tel"
                  placeholder="98XXXXXXXX"
                  hint="The operator may call this number about the trip."
                  error={errors.phone?.message}
                  {...register('phone')}
                />

                <div className="flex items-baseline justify-between border-t border-line pt-4">
                  <span className="text-mute">Total</span>
                  <span className="font-display text-2xl">{formatNpr(total)}</span>
                </div>

                <Button type="submit" size="lg" fullWidth loading={isPending} disabled={selected.length === 0}>
                  Reserve {selected.length > 0 ? `${selected.length} ${selected.length === 1 ? 'seat' : 'seats'}` : 'seats'}
                </Button>
                <p className="text-center text-xs text-mute">
                  You pay at the counter before the coach leaves. Nothing is charged online.
                </p>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default TripDetailPage
