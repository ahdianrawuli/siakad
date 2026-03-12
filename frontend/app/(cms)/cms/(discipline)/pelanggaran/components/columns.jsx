
import { cn, formatDate } from "@/lib/utils"
import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"
import { type } from "os";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "student",
            title: (
                <div className="flex flex-col text-center">
                    <span>Nama Siswa</span>
                    <span>NISN</span>
                </div>
            ),
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">{row.original?.student?.name ?? "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.student?.nisn ?? "-"}</span>
                </div>
            ),
            sorting: true,
        },
        {
            key: "violation.description",
            title: "Pelanggaran",
            value: (row) => row.original?.violation?.description ?? "-",
            cellClass: " justify-center",
        },
        {
            key: "violation.category",
            title: "Kategori",
            value: (row) => row.original?.violation?.category ?? "-",
            type: "badge",
            badgeColor: badges.violationCategory,
            badgeVariant: "secondary",
            cellClass: "justify-center",
        },
        {
            key: "committed_at",
            title: "Tanggal Pelanggaran",
            value: (row) =>
                row.original?.committed_at
                    ? formatDate(row.original.committed_at)
                    : "-",
            cellClass: "justify-center",
        },
        {
            key: "sanction",
            title: "Sanksi",
            value: (row) => row.original?.sanction ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "sanction_effective_date",
            title: "Mulai Sanksi",
            value: (row) =>
                row.original?.sanction_effective_date
                    ? formatDate(row.original.sanction_effective_date)
                    : "-",
            cellClass: "justify-center",
        },
        {
            key: "sanction_end_date",
            title: "Akhir Sanksi",
            value: (row) =>
                row.original?.sanction_end_date
                    ? formatDate(row.original.sanction_end_date)
                    : "-",
            cellClass: "justify-center",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ?? "-",
            type: "badge",
            badgeColor: badges.violationStatus,
            badgeVariant: "outline",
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
                        text="Edit Pelanggaran Siswa"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Pelanggaran Siswa"
                        onClick={() => handleOpenConfirmDialog('delete',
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