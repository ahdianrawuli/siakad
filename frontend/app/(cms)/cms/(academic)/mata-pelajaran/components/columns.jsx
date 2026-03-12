import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";
import { cn } from "@/lib/utils";

import FetchDataContainer from "./fetch-data"
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "subjectDesc",
            title: "Nama Mapel",
            value: (row) => row.original?.subjectDesc ?? "-",
            sorting: true,
        },
        {
            key: "subjectCode",
            title: "Kode Mapel",
            value: (row) => row.original?.subjectCode ?? "-",
        },
        {
            key: "subjectCategory",
            title: "Kategori",
            value: (row) => row.original?.subjectCategory ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "sessionDuration",
            title: "Durasi Sesi (menit)",
            value: (row) => row.original?.subjectData?.sessionDuration ?? "-",
            cellClass: "justify-center",
        },
        // {
        //     key: "textbooks",
        //     title: "Textbook",
        //     value: (row) =>
        //         row.original?.subjectData?.textbooks
        //             ? `${row.original?.subjectData?.textbooks?.title ?? "-"} - ${row.original?.subjectData?.textbooks?.author ?? "-"}`
        //             : "-",
        // },
        // {
        //     key: "digital",
        //     title: "Materi Digital",
        //     value: (row) =>
        //         row.original?.subjectData?.digital
        //             ? `${row.original?.subjectData?.digital?.url ?? "-"} (${row.original?.subjectData?.digital?.type ?? "-"}, ${row.original?.subjectData?.digital?.duration ?? "-"})`
        //             : "-",
        // },
        {
            key: "flagActive",
            title: "Status",
            value: (row) =>
                row.original?.flagActive ? "Aktif" : "Nonaktif",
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
                            row.original.id, (row.original?.flag_active === 'ACTIVE')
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
            return (
                <div className="flex gap-1 justify-center" >
                    <ToolTipButton
                        text="Edit Mata Pelajaran"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Mata Pelajaran"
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
        statusColumn,
        actionColumn,
    ];
};