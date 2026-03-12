
import { cn } from "@/lib/utils"
import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "description",
            title: "Nama Pelanggaran",
            value: (row) => row.original?.description ?? "-",
            sorting: true,
        },
        {
            key: "code",
            title: "Kode",
            value: (row) => row.original?.code ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "category",
            title: "Kategori",
            value: (row) => row.original?.category ?? "-",
            type: "badge",
            badgeColor: badges.violationCategory,
            badgeVariant: "secondary",
            cellClass: "justify-center",
        },
        {
            key: "point",
            title: "Poin",
            className: "text-center",
            value: (row) => row.original?.point ?? "-",
            cellClass: "justify-center",
            sorting: true,
        },
        {
            key: "recommendation_sanction",
            title: "Rekomendasi Sanksi",
            value: (row) => row.original?.recommendation_sanction ?? "-",
            cellClass: "justify-center",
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
                        text="Edit Pelanggaran"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Pelanggaran"
                        onClick={() => handleOpenConfirmDialog(row.original?.id)}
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