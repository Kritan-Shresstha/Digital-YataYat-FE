import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import { useMyBookings } from '../../hook/api/useBooking'
import { formatDate, formatNpr, formatTime } from '../../helper/format'
import type { IBooking } from '../../types/booking'

const BookingRow = ({ booking }: { booking: IBooking }) => {
  const trip = booking.trip
  const cancelled = booking.status === 'CANCELLED'

  return (
    <Link
      to={`/bookings/${booking._id}`}
      className="flex flex-col gap-4 rounded-md border border-line bg-ticket p-5 transition-colors hover:border-deodar sm:flex-row sm:items-center sm:justify-between"
    >
      <div className={cancelled ? 'opacity-60' : ''}>
        <p className="font-display text-xl text-ink">
          {trip ? `${trip.from} to ${trip.to}` : 'This trip was removed'}
        </p>
        {trip && (
          <p className="mt-1 text-sm text-mute">
            {formatDate(trip.departure)} at {formatTime(trip.departure)}, {trip.operator?.name}
          </p>
        )}
        <p className="mt-2 text-sm text-mute">
          Seats {booking.seats.join(', ')}, {formatNpr(booking.totalPrice)}
        </p>
      </div>

      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
        <span className="font-display text-lg tracking-wide text-deodar">{booking.reference}</span>
        <div className="flex gap-2">
          {cancelled ? (
            <Badge name="Cancelled" variant="danger" />
          ) : (
            <>
              <Badge name="Reserved" variant="info" />
              <Badge
                name={booking.paymentStatus === 'PAID' ? 'Paid' : 'Payment due'}
                variant={booking.paymentStatus === 'PAID' ? 'success' : 'warning'}
              />
            </>
          )}
        </div>
      </div>
    </Link>
  )
}

const MyBookingsPage = () => {
  const { data: bookings, isLoading } = useMyBookings()

  const now = Date.now()
  const all = bookings ?? []
  const upcoming = all.filter(
    (b) => b.status === 'CONFIRMED' && b.trip && new Date(b.trip.departure).getTime() > now
  )
  const earlier = all.filter((b) => !upcoming.includes(b))

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl text-ink">My tickets</h1>
      <p className="mt-2 text-mute">Show the booking code at the boarding point.</p>

      {isLoading && <p className="mt-10 text-mute">Loading your tickets…</p>}

      {!isLoading && all.length === 0 && (
        <div className="mt-10 rounded-md border border-dashed border-line p-10 text-center">
          <p className="font-display text-2xl text-ink">No tickets yet</p>
          <p className="mt-2 text-mute">When you reserve a seat, your ticket will appear here.</p>
          <Link
            to="/trips"
            className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-6 font-medium text-white hover:bg-[#821d2d]"
          >
            Find a coach
          </Link>
        </div>
      )}

      {upcoming.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-2xl text-ink">Coming up</h2>
          <div className="space-y-3">
            {upcoming.map((booking) => <BookingRow key={booking._id} booking={booking} />)}
          </div>
        </section>
      )}

      {earlier.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-2xl text-ink">Earlier</h2>
          <div className="space-y-3">
            {earlier.map((booking) => <BookingRow key={booking._id} booking={booking} />)}
          </div>
        </section>
      )}
    </div>
  )
}

export default MyBookingsPage
