import Table from "../../ui/Table";
import { type AppColumnDef } from "../../ui/tableConfig";
import { useGetManageTrips } from "../../../hook/api/useTrip";
import type { ITrip } from "../../../types/trip";
import Badge from "../../ui/Badge";
import Tooltip from "../../ui/Tooltip";
import { formatDate, formatNpr, formatTime } from "../../../helper/format";
import { Edit, Trash } from "lucide-react";

interface IProps {
  onDelete: (id: string) => void
  onEdit: (trip: ITrip) => void
}

const TripTable = ({ onDelete, onEdit }: IProps) => {
  const { data, isLoading } = useGetManageTrips();

  const columns: AppColumnDef<ITrip>[] = [
    {
      accessorKey: "from",
      header: "Route",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-ink">{row.original.from} to {row.original.to}</p>
          <p className="text-xs text-mute">{row.original.vehicleType}</p>
        </div>
      ),
    },
    {
      accessorKey: "operator",
      header: "Operator",
      cell: ({ row }) => row.original.operator?.name ?? "Removed",
    },
    {
      accessorKey: "departure",
      header: "Departs",
      cell: ({ row }) => (
        <div>
          <p>{formatDate(row.original.departure)}</p>
          <p className="text-xs text-mute">{formatTime(row.original.departure)}</p>
        </div>
      ),
    },
    {
      accessorKey: "price",
      header: "Fare",
      cell: ({ row }) => formatNpr(row.original.price),
    },
    {
      accessorKey: "seatsLeft",
      header: "Seats sold",
      cell: ({ row }) => `${row.original.seatsBooked.length} of ${row.original.totalSeats}`,
    },
    {
      accessorKey: "is_active",
      header: "Status",
      cell: ({ row }) => {
        const trip = row.original
        if (new Date(trip.departure).getTime() <= Date.now()) return <Badge name="Departed" variant="default" />
        return <Badge name={trip.is_active ? "On sale" : "Hidden"} variant={trip.is_active ? "success" : "danger"} />
      },
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-5">
          <Tooltip content="Delete">
            <button className="cursor-pointer text-primary" onClick={() => onDelete(row.original._id)}>
              <Trash />
            </button>
          </Tooltip>
          <Tooltip content="Edit">
            <button className="cursor-pointer text-deodar" onClick={() => onEdit(row.original)}>
              <Edit />
            </button>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <Table<ITrip>
      data={data ?? []}
      columns={columns}
      loading={isLoading}
      emptyMessage="No trips yet. Add the first departure."
    />
  );
};

export default TripTable;
