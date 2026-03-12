import { DataTableColumnHeader } from "@/components/table/data-table-column-header";

import { Icon } from "@iconify/react";
import { cn, formatDate, ucwords } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum"

import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "position",
            title: "Posisi",
            value: (row) => row.original?.position ?? "-",
            cellClass: "uppercase",
            sorting: true,
        },
        {
            key: "staff_count",
            title: "Jumlah Staff",
            cellClass: "justify-center",
            value: (row) =>
                row.original?.staff_count ? `${row.original?.staff_count} Staff` : `0 Staff`,
        },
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
        width: "100px",
        header: ({ column, }) => (
            <DataTableColumnHeader column={column} title="ACTION" className="text-center w-[120px]" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-1">
                    <ToolTipButton
                        text="Edit Posisi"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <ToolTipButton
                        text="Hapus Posisi"
                        onClick={() => handleOpenConfirmDialog('delete',
                            row.original?.id
                        )}
                        variant="outline"
                        color="destructive"
                        icon="cuida:trash-outline"
                    />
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