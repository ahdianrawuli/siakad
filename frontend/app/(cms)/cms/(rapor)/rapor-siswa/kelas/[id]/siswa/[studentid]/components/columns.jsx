
import { cn } from "@/lib/utils"
import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "subject_name",
            title: "Nama Mata Pelajaran",
            value: (row) => row.original?.subjectDescription ?? "-",
            sorting: true,
        },
        {
            key: "report_group",
            title: "Kelompok Rapor",
            value: (row) => row.original?.reportGroup ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "grade_group",
            title: "Kelompok Nilai",
            value: (row) => row.original?.gradeGroup ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "subject_grade",
            title: "Nilai Mata Pelajaran",
            value: (row) => row.original?.subjectGrade ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "subject_predicate",
            title: "Predikat",
            value: (row) => row.original?.subjectPredicate ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "grade_description",
            title: "Deskripsi",
            value: (row) => row.original?.gradeDescription ?? "-",
            cellClass: "justify-center",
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
                    <ToolTipButton
                        text="Edit Rapor"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Rapor"
                        // onClick={() => handleOpenConfirmDialog('delete',
                        //     row.original?.id
                        // )}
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