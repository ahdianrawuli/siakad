import { DataTableColumnHeader } from "@/components/table/data-table-column-header";

import { Icon } from "@iconify/react";
import { cn, formatDate } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum"
import noProfilePict from "@/public/images/other/no-profile-picture.png"

import ToolTipButton from "@/components/customize/tooltip-button";
import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit, openImage, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.name ?? "-",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex flex-row items-center w-[220px]">
                    <div className="h-[50px] w-[50px] rounded-full overflow-hidden border border-blue-500 me-2">
                        <img
                            src={row.original?.picture || noProfilePict.src}
                            alt="Profile Picture"
                            width={50}
                            height={50}
                            style={{ objectFit: "cover" }}
                            className="object-cover cursor-pointer rounded-full overflow-hidden w-[50px] h-[50px]"
                            onClick={() => openImage(row.original?.picture || noProfilePict.src)}
                        />
                    </div>
                    <span className="font-semibold">{row.original?.name ?? "-"}</span>
                    {/* <span className="text-sm text-gray-500">{`NIK: ${row.original?.code ?? "-"}`}</span> */}
                </div>
            ),
        },
        {
            key: "nip",
            title: "NIP",
            value: (row) => row.original?.nip ?? "-",
        },
        {
            key: "gender",
            title: "Gender",
            cellClass: "justify-center",
            value: (row) =>
                row.original?.gender ? enums.gender[row.original?.gender] : "-",
        },
        {
            key: "dob",
            title: "Tanggal Lahir",
            value: (row) =>
                row.original?.dob ? formatDate(row.original?.dob) : "-",
        },
        {
            key: "email",
            title: "E-Mail",
            value: (row) => row.original?.email ?? "-",
        },
        {
            key: "phone_number",
            title: "No. Telepon",
            value: (row) => row.original?.phone_number ?? "-",
        },
        {
            key: "address",
            title: "Alamat",
            value: (row) => (
                <div className="flex flex-col w-56">
                    <span>{row.original?.address ?? "-"}</span>
                </div>
            ),
            isWrap: true,
        },
        {
            key: "role",
            title: "Role",
            value: (row) => row.original?.role?.name ?? "-",
            cellClass: "uppercase justify-center"
        },
        {
            key: "position",
            title: "Posisi",
            value: (row) => row.original?.position?.position ?? "-",
            cellClass: "uppercase justify-center"
        },
        {
            key: "sk_no",
            title: "No. SK",
            value: (row) => row.original?.sk_no ?? "-",
        },
        {
            key: "join_date",
            title: "Tanggal Bergabung",
            cellClass: "justify-end",
            value: (row) =>
                row.original?.join_date ? formatDate(row.original?.join_date) : "-",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ?? "-",
            cellClass: "justify-center",
            type: "badge",
            badgeColor: badges.staffStatus,
            badgeVariant: "outline",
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

    const statusColumn = {
        id: "set_status",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Ubah Status" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex justify-center">
                    <Switch
                        className="h-8 w-14"
                        thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
                            "text-background": (row.original?.status === 'ACTIVE'),
                            "bg-destructive text-white": (!row.original?.status === 'ACTIVE'),
                        })}
                        onCheckedChange={() => handleOpenConfirmDialog('update', row.original?.id, (row.original?.status === 'ACTIVE'))}
                        thumbIcon={
                            row.original?.status === 'ACTIVE' ? (
                                <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
                            ) : (
                                <Icon icon="lucide:x" className=" stroke-background w-5 h-5" />
                            )
                        }
                        defaultChecked={row.original?.status === 'ACTIVE'}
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
            <DataTableColumnHeader column={column} title="ACTION" className="text-center" />
        ),
        cell: ({ row }) => {

            return (
                <div className="flex gap-1">
                    <ToolTipButton
                        text="Edit Staff"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Staff"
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