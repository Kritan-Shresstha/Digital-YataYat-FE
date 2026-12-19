import { Link } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import Badge from '../../components/ui/Badge'
import { useGetStats } from '../../hook/api/useBooking'
import { formatDate, formatNpr } from '../../helper/format'

const DashboardPage = () => {
  const user = useAuthStore((s) => s.user)
  const { data: stats, isLoading } = useGetStats()

  const firstName = user?.name?.split(' ')[0]

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl text-ink">Hello, {firstName}</h1>
      <p className="mt-1 text-mute">Here is where tickets stand today.</p>

      {isLoading || !stats ? (
        <p className="mt-10 text-mute">Loading the numbers…</p>
      ) : (
        <>
          <div className="mt-8 grid overflow-hidden rounded-md border border-line bg-ticket sm:grid-cols-3 sm:divide-x sm:divide-line">
            <div className="border-b border-line p-6 sm:border-b-0">
              <p className="text-sm text-mute">Trips on sale</p>
              <p className="mt-2 font-display text-4xl text-ink">{stats.upcomingTrips}</p>
              <p className="mt-1 text-sm text-mute">from {stats.operators} active operators</p>
            </div>
            <div className="border-b border-line p-6 sm:border-b-0">
              <p className="text-sm text-mute">Reserved bookings</p>
              <p className="mt-2 font-display text-4xl text-ink">{stats.confirmedBookings}</p>
              <p className="mt-1 text-sm">
                {stats.awaitingPayment > 0 ? (
                  <Link to="/dashboard/bookings" className="font-semibold text-primary hover:underline">
                    {stats.awaitingPayment} waiting for payment
                  </Link>
                ) : (
                  <span className="text-mute">Everything is paid</span>
                )}
              </p>
            </div>
            <div className="p-6">
              <p className="text-sm text-mute">Paid so far</p>
              <p className="mt-2 font-display text-4xl text-ink">{formatNpr(stats.revenue)}</p>
              <p className="mt-1 text-sm text-mute">{stats.seatsSold} seats sold</p>
            </div>
          </div>

          <div className="mt-10 flex items-end justify-between">
            <h2 className="font-display text-2xl text-ink">Latest bookings</h2>
            <Link to="/dashboard/bookings" className="text-sm font-semibold text-primary hover:underline">
              See all bookings
            </Link>
          </div>

          {stats.latestBookings.length === 0 ? (
            <p className="mt-4 rounded-md border border-dashed border-line p-8 text-center text-mute">
              No bookings yet. They will appear here as soon as someone reserves a seat.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line rounded-md border border-line bg-ticket">
              {stats.latestBookings.map((booking) => (
                <li key={booking._id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <p className="font-medium text-ink">
                      {booking.passengerName}
                      <span className="ml-3 font-display tracking-wide text-deodar">{booking.reference}</span>
                    </p>
                    <p className="text-sm text-mute">
                      {booking.trip ? `${booking.trip.from} to ${booking.trip.to}, ${formatDate(booking.trip.departure)}` : 'Trip removed'}
                      {', seats '}
                      {booking.seats.join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{formatNpr(booking.totalPrice)}</span>
                    {booking.status === 'CANCELLED' ? (
                      <Badge name="Cancelled" variant="danger" />
                    ) : (
                      <Badge
                        name={booking.paymentStatus === 'PAID' ? 'Paid' : 'Payment due'}
                        variant={booking.paymentStatus === 'PAID' ? 'success' : 'warning'}
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}

export default DashboardPage
