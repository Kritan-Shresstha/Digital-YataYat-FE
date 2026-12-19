import Table from "../../ui/Table";
import { type AppColumnDef } from "../../ui/tableConfig";
import { useGetManageOperators } from "../../../hook/api/useOperator";
import type { IOperator } from "../../../types/operator";
import Badge from "../../ui/Badge";
import Tooltip from "../../ui/Tooltip";
import OperatorMark from "../../ui/OperatorMark";
import { Edit, Trash } from "lucide-react";



interface IProps {
  onDelete: (id: string) => void
  onEdit: (operator: IOperator) => void
}




const OperatorTable = ({ onDelete, onEdit }: IProps) => {
  const { data, isLoading } = useGetManageOperators();

  const columns: AppColumnDef<IOperator>[] = [
    {
      accessorKey: "name",
      header: "Operator",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <OperatorMark operator={row.original} size={36} />
          <span className="font-medium text-ink">{row.original.name}</span>
        </div>
      ),
    },
    {
      accessorKey: "headOffice",
      header: "Head office",
    },
    {
      accessorKey: "is_active",
      header: "Status",
      cell: ({ row }) => (
        <Badge name={row.original.is_active ? "Listed" : "Hidden"} variant={row.original.is_active ? "success" : "danger"} />
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Added",
      cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString('en-GB'),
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
    <Table<IOperator>
      data={data ?? []}
      columns={columns}
      loading={isLoading}
      emptyMessage="No operators yet. Add the first one."
    />
  );
};

export default OperatorTable;
