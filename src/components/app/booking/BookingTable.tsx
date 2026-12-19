import Table from "../../ui/Table";
import { type AppColumnDef } from "../../ui/tableConfig";
import { useGetAllBookings } from "../../../hook/api/useBooking";
import type { IBooking } from "../../../types/booking";
import Badge from "../../ui/Badge";
import { formatDate, formatNpr, formatTime } from "../../../helper/format";

interface IProps {
  onMarkPaid: (booking: IBooking) => void
  onCancel: (booking: IBooking) => void
  busyId: string | null
}

const BookingTable = ({ onMarkPaid, onCancel, busyId }: IProps) => {
  const { data, isLoading } = useGetAllBookings();

  const columns: AppColumnDef<IBooking>[] = [
    {
      accessorKey: "reference",
      header: "Code",
      cell: ({ row }) => <span className="font-display tracking-wide text-deodar">{row.original.reference}</span>,
    },
    {
      accessorKey: "passengerName",
      header: "Passenger",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-ink">{row.original.passengerName}</p>
          <p className="text-xs text-mute">{row.original.phone}</p>
        </div>
      ),
    },
    {
      accessorKey: "trip",
      header: "Trip",
      cell: ({ row }) => {
        const trip = row.original.trip
        if (!trip) return <span className="text-mute">Removed</span>
        return (
          <div>
            <p>{trip.from} to {trip.to}</p>
            <p className="text-xs text-mute">{formatDate(trip.departure)}, {formatTime(trip.departure)}</p>
          </div>
        )
      },
    },
    {
      accessorKey: "seats",
      header: "Seats",
      cell: ({ row }) => row.original.seats.join(", "),
    },
    {
      accessorKey: "totalPrice",
      header: "Total",
      cell: ({ row }) => formatNpr(row.original.totalPrice),
    },
    {
      accessorKey: "paymentStatus",
      header: "Status",
      cell: ({ row }) => {
        const booking = row.original
        if (booking.status === "CANCELLED") return <Badge name="Cancelled" variant="danger" />
        return (
          <Badge
            name={booking.paymentStatus === "PAID" ? "Paid" : "Payment due"}
            variant={booking.paymentStatus === "PAID" ? "success" : "warning"}
          />
        )
      },
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const booking = row.original
        if (booking.status === "CANCELLED") return <span className="text-xs text-mute">None</span>
        const busy = busyId === booking._id
        return (
          <div className="flex items-center gap-4 text-sm font-medium">
            {booking.paymentStatus === "PENDING" && (
              <button
                disabled={busy}
                onClick={() => onMarkPaid(booking)}
                className="cursor-pointer text-deodar hover:underline disabled:opacity-50"
              >
                Mark paid
              </button>
            )}
            <button
              disabled={busy}
              onClick={() => onCancel(booking)}
              className="cursor-pointer text-primary hover:underline disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        )
      },
    },
  ];

  return (
    <Table<IBooking>
      data={data ?? []}
      columns={columns}
      loading={isLoading}
      emptyMessage="No bookings yet."
    />
  );
};

export default BookingTable;
