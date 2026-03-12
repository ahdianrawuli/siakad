import { usePathname, useRouter } from "next/navigation";


import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const pathname = usePathname();
    const router = useRouter();

    const handleClickRooms = (rowId) => {
        router.push(`/cms/data-asrama/rooms/${rowId}/edit`);
    };
    const fields = [
        {
            key: "name",
            title: "Nama Asrama",
            value: (row) => row.original?.name ?? "-",
            sorting: true,
        },
        {
            key: "dormitory_unit",
            title: "Unit",
            value: (row) => row.original?.dormitory_unit?.name ?? "-",
            cellClass: "justify-center"
        },
        {
            key: "dormitory_teacher",
            title: "Guru Asrama",
            value: (row) => row.original?.dormitory_teacher?.full_name ?? "-",
            cellClass: "justify-center"
        },
        {
            key: "total_room",
            title: "Total Kamar",
            value: (row) => row.original?.total_room ?? 0,
            cellClass: "justify-center"
        },
        {
            key: "total_student",
            title: "Total Siswa",
            value: (row) => row.original?.total_student ?? 0,
            cellClass: "justify-center"
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            let val = value(row);
            val = typeof val === 'string' ? val.replace("_", " ") : val

            return (
                <div className={`flex gap-2 ${cellClass ?? ""}`}>
                    {type === "badge" ? (
                        <Badge
                            variant={badgeVariant ?? ""}
                            color={
                                badgeColor(row) || "secondary"
                            }
                            className="py-1.5"
                        >
                            {val.replace("_", " ")}
                        </Badge>
                    ) : (
                        <span
                            className={`max-w-[500px] truncate font-medium`}
                        >
                            {val}
                        </span>
                    )}
                </div>
            )
        },
        filterFn: (row, id, filterValue) => {
            return filterValue.includes(value(row));
        },
        meta: { title },
        enableSorting: sorting ?? false,
    }));

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-1 justify-center" >
                    <ToolTipButton
                        text="Edit Asrama"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer dormitoryId={row.original.id} variant="sheet" />
                    <ToolTipButton
                        text="Edit Kamar Asrama"
                        onClick={() => handleClickRooms(
                            row.original?.id
                        )}
                        variant="outline"
                        color="info"
                        icon="fa-solid:bed"
                    />
                </div >
            )
        },
        enableSorting: false,
        enableHiding: false,
    };

    return [

        ...fieldColumns,
        actionColumn,
    ];
};