
import { formatDate } from "@/lib/utils"
import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpen }) => {
    const fields = [
        {
            key: "name",
            title: "Nama Siswa",
            value: (row) => row.original?.student?.name ?? "-",
            sorting: true,
        },
        {
            key: "date",
            title: "Tanggal Konseling",
            value: (row) => row.original?.date ? formatDate(row.original?.date) : "-",
            cellClass: "justify-center",
        },
        {
            key: "category",
            title: "Kategori",
            value: (row) => row.original?.category ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "problem",
            title: "Permasalahan",
            value: (row) => row.original?.problem ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ?? "-",
            cellClass: "justify-center",
            type: "badge",
            badgeColor: (row) => badges.conseling.status[row.original?.status],
            badgeVariant: "outline",
        }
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
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Approval Konseling"
                        onClick={() => handleOpen.approval(row.original)}
                        variant="outline"
                        color="primary"
                        icon="lucide:ticket-check"
                        isDisable={row.original?.status !== 'REQUESTED' && row.original?.status !== 'REJECTED'}
                    />
                    <ToolTipButton
                        text="Catatan Hasil Konseling"
                        onClick={() => handleOpen.notesConseling(row.original)}
                        variant="outline"
                        color="info"
                        icon="proicons:note"
                        isDisable={row.original?.status !== 'SCHEDULED' && row.original?.status !== 'CLOSED'}
                    />
                    <ToolTipButton
                        text="Edit Konseling"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <ToolTipButton
                        text="Hapus Konseling"
                        onClick={() => handleOpen.confirmDialog('delete',
                            row.original?.id
                        )}
                        variant="outline"
                        color="destructive"
                        icon="cuida:trash-outline"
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