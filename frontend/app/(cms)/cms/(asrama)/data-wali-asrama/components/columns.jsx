import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import FetchDataContainer from "./fetch-data"
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "dormitory_teacher.full_name",
            title: "Guru Asrama",
            value: (row) => row.original?.dormitory_teacher?.full_name ?? "-",
            sorting: true,
        },
        {
            key: "teacher_nip",
            title: "NIP",
            value: (row) => row.original?.dormitory_teacher?.nip ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "dormitory_unit",
            title: "Unit",
            value: (row) => row.original?.dormitory_unit?.name ?? "-",
            cellClass: "justify-center"
        },
        {
            key: "dormitory_name",
            title: "Gedung Asrama",
            value: (row) => row.original?.name ?? "-",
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
                                badgeColor[value(row)] || "secondary"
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
                        text="Edit Wali Asrama"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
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