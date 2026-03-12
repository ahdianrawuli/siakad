
import { cn } from "@/lib/utils"
import { Icon } from "@iconify/react";
import badges from "@/lib/constant/badges";
import { usePathname, useRouter } from "next/navigation";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import ToolTipButton from "@/components/customize/tooltip-button";

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const pathname = usePathname();
    const router = useRouter();

    const handleClickRooms = (rowId) => {
        router.push(`/cms/data-ekstrakurikuler/${rowId}/kelola-siswa`);
    };
    const fields = [
        {
            key: "name",
            title: "Nama Ekstrakulikuler",
            value: (row) => row.original?.name ?? "-",
            sorting: true,
        },
        {
            key: "order",
            title: "Urutan",
            value: (row) => row.original?.order ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "student_count",
            title: "Jumlah Siswa",
            value: (row) => row.original?._count?.studentExtracurriculars ?? "-",
            cellClass: "justify-center",
        },
        // {
        //     key: "description",
        //     title: "Deskripsi",
        //     value: (row) => row.original?.description ?? "-",
        //     cellClass: "justify-center",
        // },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ? "Aktif" : "Nonaktif",
            type: "badge",
            badgeColor: (row) =>
                row.original?.status ? badges.booleanStatus[row.original?.status] : "secondary",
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

    // const statusColumn = {
    //     id: "set_flag_active",
    //     header: ({ column }) => (
    //         <DataTableColumnHeader column={column} title="Ubah Status" className="text-center uppercase" />
    //     ),
    //     cell: ({ row }) => {
    //         return (
    //             <div className="flex justify-center">
    //                 <Switch
    //                     className="h-8 w-14"
    //                     thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
    //                         "text-background": row.original?.status,
    //                         "bg-destructive text-white": !row.original?.status,
    //                     })}
    //                     onCheckedChange={() => handleOpenConfirmDialog('update', row.original.id, row.original?.status)}
    //                     thumbIcon={
    //                         row.original?.status ? (
    //                             <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
    //                         ) : (
    //                             <Icon icon="lucide:x" className=" stroke-background w-5 h-5" />
    //                         )
    //                     }
    //                     defaultChecked={row.original?.status}
    //                 />
    //             </div>
    //         )
    //     },
    //     enableSorting: false,
    //     enableHiding: false,
    // };

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-1 justify-center" >
                    <ToolTipButton
                        text="Edit Ekstrakulikuler"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Siswa Ekstrakulikuler"
                        onClick={() => handleClickRooms(
                            row.original?.id,
                        )}
                        variant="outline"
                        color="primary"
                        icon="mdi:account-group-outline"
                    />
                    <ToolTipButton
                        text="Hapus Ekstrakulikuler"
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
        // statusColumn,
        actionColumn,
    ];
};