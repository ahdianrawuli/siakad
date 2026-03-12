import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Icon } from "@iconify/react";

import badges from "@/lib/constant/badges";

import FetchDataContainer from "./fetch-data"
import Delete from "./modal/delete"

export const createColumns = ({ onEdit }) => {
    const fields = [
        {
            key: "question_name",
            title: "Nama Pertanyaan",
            value: (row) => row.original?.question_name ?? "-",
            sorting: true,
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
            return (<div className="flex gap-1 justify-center" >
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
                <Delete />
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