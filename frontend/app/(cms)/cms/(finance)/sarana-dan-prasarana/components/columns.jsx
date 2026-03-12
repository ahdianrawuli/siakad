import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import { cn } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";

import ToolTipButton from "@/components/customize/tooltip-button";
import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog, viewDocument }) => {
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.name ?? "-",
            sorting: true,
        },
        {
            key: "description",
            title: "Deskripsi",
            value: (row) => row.original?.description ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "order",
            title: "Jumlah",
            value: (row) => row.original?.order ?? "-",
            cellClass: "justify-center",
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

    const fileClolumn = {
        id: "file",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="GAMBAR" className="text-center" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-2 justify-center">
                    {row.original?.image ? (
                        <Button
                            size="md"
                            color="info"
                            variant="outline"
                            onClick={() => viewDocument(row.original)}
                        >
                            <Icon icon="hugeicons:file-view" className="mr-2 h-4 w-4" /> View File
                        </Button>) : (
                        <span> - </span>
                    )}
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    }

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="ACTION" className="text-center" />
        ),
        cell: ({ row }) => {

            return (
                <div className="flex gap-1 justify-center">
                    <ToolTipButton
                        text="Edit Sarana dan Prasarana"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" viewDocument={viewDocument} />
                    <ToolTipButton
                        text="Hapus Sarana dan Prasarana"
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
        fileClolumn,
        actionColumn,
    ];
};