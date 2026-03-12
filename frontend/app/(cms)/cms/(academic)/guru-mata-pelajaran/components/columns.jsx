import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { cn, formatDate, ucwords } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";

import noProfilePict from "@/public/images/other/no-profile-picture.png"

import ToolTipButton from "@/components/customize/tooltip-button";
import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, openImage }) => {
    const fields = [
        {
            key: "fullName",
            title: "Name",
            value: (row) => row.original?.fullName ?? "-",
            sorting: true,
        },
        {
            key: "class",
            title: "Kelas",
            value: (row) => row.original?.teacherCapacity?.class ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "subjects",
            title: "Mata Pelajaran",
            value: (row) => row.original?.teacherCapacity?.subjects || "-",
            isWrap: true,
            cellClass: "justify-center",
        }
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, cellClass, type, badgeColor, badgeVariant, customCell, isWrap = false }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className={cn("text-center uppercase", className)} />
        ),
        cell: ({ row }) => {
            if (customCell) {
                return customCell({ row });
            }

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
                            className="py-1.5 min-w-[100px] justify-center"
                        >
                            {val.replace("_", " ")}
                        </Badge>
                    ) : (
                        <span
                            className={`max-w-[500px] ${isWrap ? 'text-wrap' : 'truncate'} font-medium`}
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
            <DataTableColumnHeader column={column} title="ACTION" className="text-center" />
        ),
        cell: ({ row }) => {

            return (
                <div className="flex gap-1 justify-center">
                    {/* <ToolTipButton
                        text="Edit Guru Mata Pelajaran"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    /> */}
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    {/* <ToolTipButton
                        text="Hapus Kelas"
                        onClick={() => handleOpenConfirmDialog('delete',
                            row.original?.id
                        )}
                        variant="outline"
                        color="destructive"
                        icon="cuida:trash-outline"
                    /> */}
                </div>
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