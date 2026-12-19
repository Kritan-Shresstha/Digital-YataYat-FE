import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Printer } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import ConfirmAlert from '../../components/ui/ConfirmAlert'
import Logo from '../../components/ui/Logo'
import { useCancelBooking, useGetBooking, usePayWithEsewa } from '../../hook/api/useBooking'
import { addMinutes, formatDateLong, formatDuration, formatNpr, formatTime } from '../../helper/format'

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <p className="text-sm text-mute">{label}</p>
    <div className="mt-1 font-medium text-ink">{children}</div>
  </div>
)

const TicketPage = () => {
  const { id = '' } = useParams<{ id: string }>()
  const { data: booking, isLoading, isError } = useGetBooking(id)
  const { mutateAsync: cancelBooking, isPending: cancelling } = useCancelBooking()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const { mutate: payWithEsewa, isPending: paying } = usePayWithEsewa()
  const [searchParams] = useSearchParams()
  const paymentFailed = searchParams.get('payment') === 'failed'

  useEffect(() => {
    if (paymentFailed) toast.error('The payment was not completed. You can try again.')
  }, [paymentFailed])

  if (isLoading) {
    return <p className="mx-auto max-w-2xl px-4 py-20 text-mute">Loading your ticket…</p>
  }

  if (isError || !booking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="font-display text-3xl text-ink">We could not find that ticket</p>
        <Link to="/my-bookings" className="mt-4 inline-block font-semibold text-primary hover:underline">
          Go to my tickets
        </Link>
      </div>
    )
  }

  const trip = booking.trip
  const cancelled = booking.status === 'CANCELLED'
  // eslint-disable-next-line react-hooks/purity
  const departed = trip ? new Date(trip.departure).getTime() <= Date.now() : true
  const canCancel = !cancelled && booking.paymentStatus === 'PENDING' && !departed

  async function handleCancel() {
    try {
      await cancelBooking(id)
    } catch {
      // the hook already shows an error message
    } finally {
      setConfirmOpen(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link to="/my-bookings" className="text-sm font-semibold text-primary hover:underline">
          My tickets
        </Link>
        <Button variant="outline" size="sm" leftIcon={<Printer size={15} />} onClick={() => window.print()}>
          Print ticket
        </Button>
      </div>

      <article className="overflow-hidden rounded-md border border-line bg-ticket">
        <header className="flex items-center justify-between gap-4 bg-deodar px-6 py-5 text-white">
          <Logo tone="light" />
          <div className="text-right">
            <p className="text-xs text-white/60">Booking code</p>
            <p className="font-display text-2xl tracking-wider text-brass-light">{booking.reference}</p>
          </div>
        </header>

        <div className="p-6 sm:p-8">
          {trip ? (
            <>
              <p className="text-sm text-mute">{formatDateLong(trip.departure)}</p>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                <div>
                  <p className="font-display text-3xl leading-none">{formatTime(trip.departure)}</p>
                  <p className="mt-2 font-medium">{trip.from}</p>
                  {trip.boardingPoint && <p className="text-sm text-mute">{trip.boardingPoint}</p>}
                </div>
                <div className="w-16 text-center sm:w-24">
                  <p className="mb-2 text-xs text-mute">{formatDuration(trip.durationMinutes)}</p>
                  <div className="h-px bg-brass" />
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl leading-none">
                    {formatTime(addMinutes(trip.departure, trip.durationMinutes))}
                  </p>
                  <p className="mt-2 font-medium">{trip.to}</p>
                  {trip.droppingPoint && <p className="text-sm text-mute">{trip.droppingPoint}</p>}
                </div>
              </div>

              <p className="mt-6 text-sm text-mute">
                {trip.operator?.name}, {trip.vehicleType}
              </p>
            </>
          ) : (
            <p className="text-mute">This trip has been removed by the operator.</p>
          )}

          <dl className="mt-8 grid gap-6 border-t border-dashed border-line pt-8 sm:grid-cols-3">
            <Fact label="Seats">{booking.seats.join(', ')}</Fact>
            <Fact label="Passenger">
              {booking.passengerName}
              <span className="block text-sm font-normal text-mute">{booking.phone}</span>
            </Fact>
            <Fact label="Total fare">{formatNpr(booking.totalPrice)}</Fact>
            <Fact label="Booking">
              <Badge name={cancelled ? 'Cancelled' : 'Reserved'} variant={cancelled ? 'danger' : 'info'} />
            </Fact>
            <Fact label="Payment">
              <Badge
                name={booking.paymentStatus === 'PAID' ? 'Paid' : 'Payment due'}
                variant={booking.paymentStatus === 'PAID' ? 'success' : 'warning'}
              />
            </Fact>
          </dl>
        </div>

        {!cancelled && (
          <div className="border-t border-dashed border-line bg-paper px-6 py-5 text-sm leading-relaxed text-mute sm:px-8">
            {booking.paymentStatus === 'PAID'
              ? 'Your fare is paid. Show this code at the boarding point and arrive 30 minutes before departure.'
              : 'Your fare is not paid. You can pay with eSewa below or at the boarding point. Arrive 30 minutes before departure.'}
          </div>
        )}

        {!cancelled && booking.paymentStatus === 'PENDING' && (
          <div className="border-t border-dashed border-line px-6 py-5 sm:px-8 print:hidden">
            <Button loading={paying} onClick={() => payWithEsewa(id)} className="w-full" size="lg">
              Pay {formatNpr(booking.totalPrice)} with eSewa
            </Button>
          </div>
        )}
      </article>

      {canCancel && (
        <div className="mt-6 text-right print:hidden">
          <button
            onClick={() => setConfirmOpen(true)}
            className="cursor-pointer text-sm font-semibold text-primary hover:underline"
          >
            Cancel this booking
          </button>
        </div>
      )}

      <ConfirmAlert
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleCancel}
        title="Cancel this booking?"
        description="Your seats will go back on sale for other passengers."
        loading={cancelling}
      />
    </div>
  )
}

export default TicketPage


