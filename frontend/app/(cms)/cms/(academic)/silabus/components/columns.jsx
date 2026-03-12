import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import ToolTipButton from "@/components/customize/tooltip-button";
import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "syllabusData",
            title: "Silabus",
            value: (row) => row.original?.syllabusData ?? "-",
            sorting: true,
        },
        {
            key: "class_grade",
            title: "Kelas",
            value: (row) => row.original?.classGrade ?? "-",
        },
        {
            key: "academic_year",
            title: "Tahun Akademik",
            value: (row) => row.original?.academicYear ?? "-",
        },
        {
            key: "version",
            title: "Versi",
            value: (row) => row.original?.version ?? "-",
        },
        {
            key: "is_active",
            title: "Status",
            value: (row) => row.original?.isActive ? "Aktif" : "Nonaktif",
            type: "badge",
            badgeColor: {
                Aktif: "success",
                Nonaktif: "destructive",
            },
            badgeVariant: "outline",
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
                        text="Edit Silabus"
                        onClick={() => onEdit(row.original.syllabusId)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Kelas"
                        onClick={() => handleOpenConfirmDialog('delete',
                            row.original?.syllabusId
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