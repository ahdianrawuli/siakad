import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import { Icon } from "@iconify/react";

import badges from "@/lib/constant/badges";
import { formatDate, ucwords, cn } from "@/lib/utils"

import FetchDataContainer from "./fetch-data"
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "curriculumDesc",
            title: "Nama Kurikulum",
            value: (row) => row.original?.curriculumDesc ?? "-",
            sorting: true,
        },
        {
            key: "curriculumCode",
            title: "Kode Kurikulum",
            value: (row) => row.original?.curriculumCode ?? "-",
        },
        {
            key: "grade",
            title: "Jenjang/Kelas",
            value: (row) => row.original?.grade ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "academicYear",
            title: "Tahun Ajaran",
            value: (row) => row.original?.academicYear ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "period",
            title: (
                <div className="flex flex-col text-center">
                    <span>Periode</span>
                    <span>Kurikulum</span>
                </div>
            ),
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">
                        {row.original?.curriculumConfig?.start ? formatDate(row.original?.curriculumConfig?.start) : "-"} -
                    </span>

                    <span className="text-sm text-gray-500">
                        {row.original?.curriculumConfig?.end ? formatDate(row.original?.curriculumConfig?.end) : "-"}
                    </span>
                </div>
            ),
        },
        {
            key: "totalClass",
            title: "Jumlah Kelas",
            value: (row) => row.original?.curriculumConfig?.totalClass ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "isSeparateGender",
            title: "Pisah Gender",
            value: (row) => row.original?.curriculumConfig?.isSeparateGender
                ? "Ya"
                : "Tidak",
            type: "badge",
            badgeColor: (row) => badges.booleanStatus[row.original?.curriculumConfig?.isSeparateGender],
            cellClass: "justify-center",
        },
        {
            key: "flagActive",
            title: "Status",
            value: (row) => row.original?.flagActive ? "Aktif" : "Nonaktif",
            type: "badge",
            badgeColor: (row) => badges.booleanStatus[row.original?.flagActive],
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

    const statusColumn = {
        id: "set_flag_active",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Ubah Status" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex justify-center">
                    <Switch
                        className="h-8 w-14"
                        thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
                            "text-background": row.original?.flagActive,
                            "bg-destructive text-white": !row.original?.flagActive,
                        })}
                        onCheckedChange={() => handleOpenConfirmDialog('update',
                            row.original.curriculumId, row.original?.flagActive
                        )}
                        thumbIcon={
                            row.original?.flagActive ? (
                                <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
                            ) : (
                                <Icon icon="lucide:x" className="stroke-background w-5 h-5" />
                            )
                        }
                        defaultChecked={row.original?.flagActive}
                    />
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    };

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (<div className="flex gap-1 justify-center" >
                <ToolTipButton
                    text="Edit Kurikulum"
                    onClick={() => onEdit(row.original)}
                    variant="outline"
                    color="warning"
                    icon="mingcute:edit-2-line"
                />
                <FetchDataContainer detail={row.original} variant="sheet" />
                <ToolTipButton
                    text="Hapus Kurikulum"
                    onClick={() => handleOpenConfirmDialog('delete',
                        row.original?.curriculumId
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
        statusColumn,
        actionColumn,
    ];
};