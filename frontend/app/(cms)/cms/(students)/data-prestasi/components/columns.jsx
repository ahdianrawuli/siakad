import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import { formatDate, ucwords } from "@/lib/utils"
import { cn } from "@/lib/utils";
import badges from "@/lib/constant/badges";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "student.name",
            title: "Nama Santri",
            value: (row) => row.original?.student?.name ?? "-",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex flex-col w-[180px]">
                    <span className="font-semibold">{row.original?.student?.name ?? "-"}</span>
                    <span className="text-sm text-gray-500">{`NISN: ${row.original?.student?.nisn ?? "-"}`}</span>
                </div>
            ),
        },
        {
            key: "title",
            title: "Judul Prestasi",
            value: (row) => row.original?.title ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "date",
            title: "Tanggal Prestasi",
            value: (row) => row.original?.date ? formatDate(row.original?.date) : "-",
            cellClass: "justify-center",
        },
        {
            key: "category",
            title: "Kategori",
            value: (row) => row.original?.category ? ucwords(row.original?.category.replace("_", " ")) : "-",
            cellClass: "justify-center",
        },
        {
            key: "level",
            title: "Tingkat",
            value: (row) => row.original?.level ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "rank",
            title: "Peringkat",
            value: (row) => row.original?.rank ?? "-",
            cellClass: "justify-center",
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, cellClass, type, badgeColor, badgeVariant, isWrap = false, customCell }) => ({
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
                    <ToolTipButton
                        text="Edit Prestasi Siswa"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Prestasi Siswa"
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