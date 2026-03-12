import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import FetchDataContainer from "./fetch-data"
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "teacher_name",
            title: "Nama Guru",
            value: (row) => row.original?.teacher?.name ?? "-",
            sorting: true,
        },
        {
            key: "teacher_nip",
            title: "NIP",
            value: (row) => row.original?.teacher?.nip ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "class_name",
            title: "Nama Ekstrakulikuler",
            value: (row) => row.original?.class?.class_name ?? "-",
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
                    <Button
                        size="icon"
                        variant="outline"
                        color="secondary"
                        className=" h-9 w-9 mr-2"
                        onClick={() => onEdit(row.original)}
                    >
                        <Icon icon="heroicons:pencil" className=" h-4 w-4  " />
                    </Button>
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Kelas"
                        onClick={() => handleOpenConfirmDialog('delete',
                            // row.original?.id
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