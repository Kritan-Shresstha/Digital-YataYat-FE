import { useState } from "react";
import BookingTable from "../../components/app/booking/BookingTable";
import ConfirmAlert from "../../components/ui/ConfirmAlert";
import { useCancelBooking, useMarkBookingPaid } from "../../hook/api/useBooking";
import type { IBooking } from "../../types/booking";

const BookingPage = () => {
  const [cancelTarget, setCancelTarget] = useState<IBooking | null>(null)

  const { mutateAsync: markPaid, variables: payingId, isPending: paying } = useMarkBookingPaid()
  const { mutateAsync: cancelBooking, isPending: cancelling } = useCancelBooking()

  async function handleMarkPaid(booking: IBooking) {
    try {
      await markPaid(booking._id)
    } catch {
      // the hook already shows an error message
    }
  }

  async function handleCancelConfirm() {
    if (!cancelTarget) return
    try {
      await cancelBooking(cancelTarget._id)
    } catch {
      // the hook already shows an error message
    } finally {
      setCancelTarget(null)
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-ink">Bookings</h1>
        <p className="mt-1 text-mute">
          When a passenger pays at the counter, mark the ticket as paid. Cancelling puts the seats back on sale.
        </p>
      </div>

      <BookingTable
        onMarkPaid={handleMarkPaid}
        onCancel={setCancelTarget}
        busyId={paying ? (payingId ?? null) : null}
      />

      <ConfirmAlert
        open={cancelTarget !== null}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancelConfirm}
        title="Cancel this booking?"
        loading={cancelling}
        description={
          cancelTarget
            ? `Booking ${cancelTarget.reference} for ${cancelTarget.passengerName} will be cancelled and its seats released.`
            : ''
        }
      />
    </div>
  );
};

export default BookingPage;
